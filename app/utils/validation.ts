/**
 * Comprehensive validation utilities for security and data integrity
 */

// Field length limits
export const FIELD_LIMITS = {
  fullName: { min: 2, max: 100 },
  email: { min: 5, max: 254 },
  companyName: { min: 1, max: 200 },
  mobileNumber: { min: 5, max: 30 },
  serviceQuery: { min: 1, max: 200 },
  challenge: { min: 1, max: 200 },
  helpMessage: { min: 0, max: 5000 },
};

// Allowed characters patterns
const PATTERNS = {
  // Name: letters, spaces, hyphens, apostrophes, and international characters
  name: /^[a-zA-Z\s\-'àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]+$/,
  // Email: RFC 5322 compliant
  email: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  // Phone: digits, spaces, hyphens, parentheses, plus sign, periods
  phone: /^\+?[0-9\s\-()]+$/,
  // Service query and challenge: alphanumeric, spaces, and common punctuation
  selectOption: /^[a-zA-Z0-9\s\-(),.']+$/,
};

// Malicious patterns to detect
const MALICIOUS_PATTERNS = [
  /<script[^>]*>.*?<\/script>/gi,
  /javascript:/gi,
  /on\w+\s*=/gi, // onclick, onerror, etc.
  /<iframe/gi,
  /<object/gi,
  /<embed/gi,
  /data:text\/html/gi,
  /vbscript:/gi,
  /expression\(/gi,
  /@import/gi,
  /\\x[0-9a-f]{2}/gi, // Hex encoded characters
  /%[0-9a-f]{2}/gi, // URL encoded characters (suspicious)
  /union\s+select/gi,
  /drop\s+table/gi,
  /delete\s+from/gi,
  /insert\s+into/gi,
  /update\s+set/gi,
  /exec\s*\(/gi,
  /eval\s*\(/gi,
  /<svg/gi,
  /<img/gi,
];

/**
 * Validates full name
 */
export function validateFullName(name: string): { valid: boolean; error?: string } {
  if (!name || typeof name !== 'string') {
    return { valid: false, error: 'Full name is required' };
  }

  const trimmed = name.trim();

  if (trimmed.length < FIELD_LIMITS.fullName.min) {
    return { valid: false, error: `Full name must be at least ${FIELD_LIMITS.fullName.min} characters` };
  }

  if (trimmed.length > FIELD_LIMITS.fullName.max) {
    return { valid: false, error: `Full name must not exceed ${FIELD_LIMITS.fullName.max} characters` };
  }

  if (!PATTERNS.name.test(trimmed)) {
    return { valid: false, error: 'Full name contains invalid characters' };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Invalid characters detected' };
  }

  return { valid: true };
}

/**
 * Validates email address
 */
export function validateEmail(email: string): { valid: boolean; error?: string } {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email is required' };
  }

  const trimmed = email.trim().toLowerCase();

  if (trimmed.length < FIELD_LIMITS.email.min) {
    return { valid: false, error: 'Email is too short' };
  }

  if (trimmed.length > FIELD_LIMITS.email.max) {
    return { valid: false, error: 'Email is too long' };
  }

  if (!PATTERNS.email.test(trimmed)) {
    return { valid: false, error: 'Invalid email format' };
  }

  // Additional checks
  if (trimmed.includes('..')) {
    return { valid: false, error: 'Invalid email format' };
  }

  if (trimmed.startsWith('.') || trimmed.endsWith('.')) {
    return { valid: false, error: 'Invalid email format' };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Invalid email format' };
  }

  return { valid: true };
}

/**
 * Validates company name
 */
export function validateCompanyName(companyName: string): { valid: boolean; error?: string } {
  if (!companyName || typeof companyName !== 'string') {
    return { valid: false, error: 'Company name is required' };
  }

  const trimmed = companyName.trim();

  if (trimmed.length < FIELD_LIMITS.companyName.min) {
    return { valid: false, error: 'Company name is required' };
  }

  if (trimmed.length > FIELD_LIMITS.companyName.max) {
    return { valid: false, error: `Company name must not exceed ${FIELD_LIMITS.companyName.max} characters` };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Invalid characters detected' };
  }

  return { valid: true };
}

/**
 * Validates phone number
 */
export function validatePhoneNumber(phone: string): { valid: boolean; error?: string } {
  if (!phone || typeof phone !== 'string') {
    return { valid: true }; // Phone is optional
  }

  const trimmed = phone.trim();

  if (trimmed.length === 0) {
    return { valid: true }; // Empty is allowed
  }

  if (trimmed.length < FIELD_LIMITS.mobileNumber.min) {
    return { valid: false, error: `Phone number must be at least ${FIELD_LIMITS.mobileNumber.min} characters` };
  }

  if (trimmed.length > FIELD_LIMITS.mobileNumber.max) {
    return { valid: false, error: `Phone number must not exceed ${FIELD_LIMITS.mobileNumber.max} characters` };
  }

  // Remove spaces and formatting for validation
  const digitsOnly = trimmed.replace(/[\s\-()]/g, '');
  
  if (!/^\+?[0-9]+$/.test(digitsOnly)) {
    return { valid: false, error: 'Phone number contains invalid characters' };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Invalid phone number format' };
  }

  return { valid: true };
}

/**
 * Validates service query (dropdown selection)
 */
export function validateServiceQuery(serviceQuery: string): { valid: boolean; error?: string } {
  if (!serviceQuery || typeof serviceQuery !== 'string') {
    return { valid: false, error: 'Service query is required' };
  }

  const trimmed = serviceQuery.trim();

  if (trimmed.length === 0) {
    return { valid: false, error: 'Service query is required' };
  }

  if (trimmed.length > FIELD_LIMITS.serviceQuery.max) {
    return { valid: false, error: 'Service query is too long' };
  }

  // Validate against allowed options (whitelist approach)
  const allowedOptions = [
    'Content Creation',
    'Strategy and Planning',
    'Full Stack Creative Engine',
    'Not Sure Yet (I need guidance)'
  ];

  if (!allowedOptions.includes(trimmed)) {
    return { valid: false, error: 'Invalid service selection' };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Invalid selection' };
  }

  return { valid: true };
}

/**
 * Validates challenge (dropdown selection)
 */
export function validateChallenge(challenge: string): { valid: boolean; error?: string } {
  if (!challenge || typeof challenge !== 'string') {
    return { valid: false, error: 'Challenge is required' };
  }

  const trimmed = challenge.trim();

  if (trimmed.length === 0) {
    return { valid: false, error: 'Challenge is required' };
  }

  if (trimmed.length > FIELD_LIMITS.challenge.max) {
    return { valid: false, error: 'Challenge selection is too long' };
  }

  // Validate against allowed options (whitelist approach)
  const allowedOptions = [
    'I do not have enough time to create content',
    'My brand feels inconsistent across platforms',
    'I am not sure what to post',
    'My content is not getting results',
    'I need a clear marketing strategy',
    'I want a faster and more efficient creative workflow',
    'I want someone to handle everything for me',
    'Other (please specify)'
  ];

  if (!allowedOptions.includes(trimmed)) {
    return { valid: false, error: 'Invalid challenge selection' };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Invalid selection' };
  }

  return { valid: true };
}

/**
 * Validates help message
 */
export function validateHelpMessage(message: string): { valid: boolean; error?: string } {
  if (!message || typeof message !== 'string') {
    return { valid: true }; // Message is optional
  }

  const trimmed = message.trim();

  if (trimmed.length === 0) {
    return { valid: true }; // Empty is allowed
  }

  if (trimmed.length > FIELD_LIMITS.helpMessage.max) {
    return { valid: false, error: `Message must not exceed ${FIELD_LIMITS.helpMessage.max} characters` };
  }

  // Check for malicious patterns
  if (containsMaliciousContent(trimmed)) {
    return { valid: false, error: 'Message contains invalid characters' };
  }

  return { valid: true };
}

/**
 * Validates privacy policy agreement
 */
export function validatePrivacyPolicy(agreed: boolean | string): { valid: boolean; error?: string } {
  const isAgreed = agreed === true || agreed === 'true';
  
  if (!isAgreed) {
    return { valid: false, error: 'You must agree to the privacy policy' };
  }

  return { valid: true };
}

/**
 * Checks if content contains malicious patterns
 */
function containsMaliciousContent(content: string): boolean {
  if (typeof content !== 'string') {
    return false;
  }

  const lowerContent = content.toLowerCase();
  
  for (const pattern of MALICIOUS_PATTERNS) {
    if (pattern.test(lowerContent)) {
      return true;
    }
  }

  return false;
}

/**
 * Comprehensive validation for all form fields
 */
export function validateFormData(data: {
  fullName?: string;
  email?: string;
  companyName?: string;
  mobileNumber?: string;
  serviceQuery?: string;
  challenge?: string;
  helpMessage?: string;
  privacyPolicyAgreed?: boolean | string;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate full name
  const nameValidation = validateFullName(data.fullName || '');
  if (!nameValidation.valid && nameValidation.error) {
    errors.push(nameValidation.error);
  }

  // Validate email
  const emailValidation = validateEmail(data.email || '');
  if (!emailValidation.valid && emailValidation.error) {
    errors.push(emailValidation.error);
  }

  // Validate company name
  const companyValidation = validateCompanyName(data.companyName || '');
  if (!companyValidation.valid && companyValidation.error) {
    errors.push(companyValidation.error);
  }

  // Validate phone number
  const phoneValidation = validatePhoneNumber(data.mobileNumber || '');
  if (!phoneValidation.valid && phoneValidation.error) {
    errors.push(phoneValidation.error);
  }

  // Validate service query
  const serviceValidation = validateServiceQuery(data.serviceQuery || '');
  if (!serviceValidation.valid && serviceValidation.error) {
    errors.push(serviceValidation.error);
  }

  // Validate challenge
  const challengeValidation = validateChallenge(data.challenge || '');
  if (!challengeValidation.valid && challengeValidation.error) {
    errors.push(challengeValidation.error);
  }

  // Validate help message
  const messageValidation = validateHelpMessage(data.helpMessage || '');
  if (!messageValidation.valid && messageValidation.error) {
    errors.push(messageValidation.error);
  }

  // Validate privacy policy
  const privacyValidation = validatePrivacyPolicy(data.privacyPolicyAgreed || false);
  if (!privacyValidation.valid && privacyValidation.error) {
    errors.push(privacyValidation.error);
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

