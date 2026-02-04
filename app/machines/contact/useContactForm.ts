import { useMachine } from '@xstate/react';
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createContactMachine, FormFieldData, ValidationError } from './contactMachine';
import { encryptData } from '@/app/lib/encryption';

interface UseContactFormProps {
  fields: Record<string, FormFieldData>;
}

interface UseContactFormReturn {
  formData: Record<string, FormFieldData>;
  errors: ValidationError[];
  handleChange: (field: string, value: string) => void;
  handleSubmit: () => void;
  isSubmitting: boolean;
  isSuccess: boolean;
  isError: boolean;
  errorMessage: string | null;
  resetForm: () => void;
}

export const useContactForm = ({ fields }: UseContactFormProps): UseContactFormReturn => {
  // Use React's useState to manage form data instead of relying solely on XState
  const [formState, setFormState] = useState<Record<string, FormFieldData>>(fields);
  
  // Use ref to store latest formState to avoid dependency issues
  const formStateRef = useRef(formState);
  
  // Update ref whenever formState changes
  useEffect(() => {
    formStateRef.current = formState;
  }, [formState]);
  
  // Memoize the machine to prevent recreating it on every render
  // Note: We only use initial fields for machine creation, formState is managed separately
  const contactMachine = useMemo(() => createContactMachine(fields), [fields]);
  
  // Use the state machine
  const [current, send] = useMachine(contactMachine);
  
  const { errors, errorMessage } = current.context;
  
  // Using current.matches for determining the state
  const isSubmitting = current.matches('submitting');
  const isSuccess = current.matches('success');
  const isError = current.matches('error');

  // Use ref to track if we've already reset to prevent infinite loops
  const hasResetRef = useRef(false);

  // Update form data in the machine when formState changes
  useEffect(() => {
    if (isSuccess && !hasResetRef.current) {
      // Reset form values after successful submission
      setFormState(prev => {
        const resetData = { ...prev };
        Object.keys(resetData).forEach(key => {
          resetData[key] = { ...resetData[key], value: '' };
        });
        hasResetRef.current = true;
        return resetData;
      });
    } else if (!isSuccess) {
      // Reset the flag when we're not in success state
      hasResetRef.current = false;
    }
  }, [isSuccess]);

  // Field change handler
  const handleChange = useCallback((field: string, value: string) => {
    setFormState(prev => ({
      ...prev,
      [field]: {
        ...prev[field],
        value
      }
    }));
  }, []);

  // Submit the form data to the API
  const submitFormData = useCallback(async () => {
    try {
      // Use ref to get latest formState without causing re-renders
      const currentFormState = formStateRef.current;
      
      // Prepare the data for submission (excluding internal field metadata)
      const dataToSubmit = Object.entries(currentFormState).reduce((acc, [key, field]) => {
        acc[key] = field.value;
        return acc;
      }, {} as Record<string, string>);
      
      // Encrypt the data
      const encryptedData = await encryptData(dataToSubmit);
      
      // Submit the encrypted data
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ encryptedData }),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        // Handle different error status codes
        let errorMessage = result.message || 'Failed to submit the form';
        
        if (response.status === 403) {
          errorMessage = 'Unauthorized: Please submit the form from our website.';
        } else if (response.status === 429) {
          errorMessage = 'Too many requests. Please wait a moment and try again.';
        } else if (response.status === 400) {
          // Validation errors
          if (result.errors && Array.isArray(result.errors)) {
            errorMessage = result.errors.join(', ');
          } else {
            errorMessage = result.message || 'Please check your form and try again.';
          }
        } else if (response.status === 500) {
          errorMessage = 'Server error. Please try again later.';
        }
        
        throw new Error(errorMessage);
      }
      
      // Handle success
      send({ type: 'API_SUCCESS' });
    } catch (error) {
      // Handle error
      let errorMessage = 'An unexpected error occurred. Please try again.';
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      send({ type: 'API_ERROR', error: errorMessage });
    }
  }, [send]);

  // Validate the form before submission
  const validateForm = useCallback(() => {
    const newErrors: ValidationError[] = [];
    
    // Validate each field
    Object.entries(formState).forEach(([fieldName, data]) => {
      // Check required fields - skip trim for boolean-like fields
      if (data.required) {
        // For boolean-like fields (privacyPolicyAgreed), check the value directly
        if (fieldName === 'privacyPolicyAgreed') {
          if (data.value !== 'true') {
            // Let custom validation handle the error message
          } else {
            // Value is 'true', so skip the required check and let custom validation run
          }
        } else if (!data.value.trim()) {
          newErrors.push({
            field: fieldName,
            message: 'This field is required'
          });
          return;
        }
      }
      
      // Apply specific validation based on field type
      if (data.type === 'email') {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(data.value)) {
          newErrors.push({
            field: fieldName,
            message: 'Please enter a valid email address'
          });
        }
      }
      
      // Apply custom validation if provided
      if (data.validation) {
        const customError = data.validation(data.value);
        if (customError) {
          newErrors.push({
            field: fieldName,
            message: customError
          });
        }
      }
    });
    
    return newErrors;
  }, [formState]);

  // Effect to handle form submission when state becomes 'submitting'
  useEffect(() => {
    if (isSubmitting) {
      submitFormData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubmitting]);
  
  // Form submission handler
  const handleSubmit = useCallback(() => {
    const validationErrors = validateForm();
    
    if (validationErrors.length > 0) {
      // Dispatch validation errors
      send({ type: 'SUBMIT' });
    } else {
      // If no errors, proceed to submission
      send({ type: 'SUBMIT' });
    }
  }, [validateForm, send]);
  
  // Reset form handler
  const resetForm = useCallback(() => {
    const resetData = { ...formState };
    Object.keys(resetData).forEach(key => {
      resetData[key] = { ...resetData[key], value: '' };
    });
    setFormState(resetData);
    send({ type: 'RESET' });
  }, [formState, send]);
  
  return {
    formData: formState,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
    isSuccess,
    isError,
    errorMessage,
    resetForm,
  };
}; 