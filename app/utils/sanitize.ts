/**
 * Data sanitization utilities to prevent XSS and injection attacks
 */

/**
 * Sanitizes a string by removing potentially dangerous characters and HTML tags
 * @param input - The string to sanitize
 * @param maxLength - Maximum allowed length (default: 10000)
 * @returns Sanitized string
 */
export function sanitizeString(input: string, maxLength: number = 10000): string {
    if (typeof input !== 'string') {
      return '';
    }
  
    // Trim whitespace
    let sanitized = input.trim();
  
    // Limit length
    if (sanitized.length > maxLength) {
      sanitized = sanitized.substring(0, maxLength);
    }
  
    // Remove null bytes and control characters (except newlines, tabs, and carriage returns)
    sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  
    // Remove HTML tags
    sanitized = sanitized.replace(/<[^>]*>/g, '');
  
    // Escape special characters that could be used for SQL injection
    // Note: Supabase uses parameterized queries, but this adds an extra layer
    sanitized = sanitized.replace(/['";\\]/g, '');
  
    return sanitized;
  }
  
  /**
   * Sanitizes a name field
   * @param name - The name to sanitize
   * @returns Sanitized name
   */
  export function sanitizeName(name: string): string {
    if (typeof name !== 'string') {
      return '';
    }
  
    // Allow letters, spaces, hyphens, apostrophes, and common international characters
    let sanitized = name.trim();
    sanitized = sanitized.replace(/[^a-zA-Z\s\-'àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]/g, '');
    
    // Limit length to 100 characters
    if (sanitized.length > 100) {
      sanitized = sanitized.substring(0, 100);
    }
  
    return sanitized;
  }
  
  /**
   * Sanitizes an email address
   * @param email - The email to sanitize
   * @returns Sanitized email
   */
  export function sanitizeEmail(email: string): string {
    if (typeof email !== 'string') {
      return '';
    }
  
    // Convert to lowercase and trim
    let sanitized = email.trim().toLowerCase();
  
    // Remove any characters that aren't valid in email addresses
    // This is a basic sanitization - validation should be done separately
    sanitized = sanitized.replace(/[^a-zA-Z0-9._%+-@]/g, '');
  
    // Limit length to 254 characters (RFC 5321)
    if (sanitized.length > 254) {
      sanitized = sanitized.substring(0, 254);
    }
  
    return sanitized;
  }
  
  /**
   * Sanitizes a phone number
   * @param phone - The phone number to sanitize
   * @returns Sanitized phone number
   */
  export function sanitizePhone(phone: string): string {
    if (typeof phone !== 'string') {
      return '';
    }

    // Allow digits, spaces, hyphens, parentheses, plus sign, and periods
    let sanitized = phone.trim();
    
    // Remove any HTML tags first
    sanitized = sanitized.replace(/<[^>]*>/g, '');
    
    // Remove script content
    sanitized = sanitized.replace(/javascript:/gi, '');
    sanitized = sanitized.replace(/on\w+\s*=/gi, '');
    
    // Allow only valid phone characters
    sanitized = sanitized.replace(/[^0-9\s\-()+.]/g, '');
    
    // Limit length to 30 characters (increased for country code + number)
    if (sanitized.length > 30) {
      sanitized = sanitized.substring(0, 30);
    }

    return sanitized;
  }
  
  /**
   * Sanitizes a message/textarea field
   * @param message - The message to sanitize
   * @returns Sanitized message
   */
  export function sanitizeMessage(message: string): string {
    if (typeof message !== 'string') {
      return '';
    }

    let sanitized = message.trim();
    
    // Remove HTML tags
    sanitized = sanitized.replace(/<[^>]*>/g, '');
    
    // Remove script content and event handlers
    sanitized = sanitized.replace(/<script[^>]*>.*?<\/script>/gi, '');
    sanitized = sanitized.replace(/javascript:/gi, '');
    sanitized = sanitized.replace(/on\w+\s*=/gi, '');
    sanitized = sanitized.replace(/data:text\/html/gi, '');
    sanitized = sanitized.replace(/vbscript:/gi, '');
    
    // Remove SQL injection patterns
    sanitized = sanitized.replace(/union\s+select/gi, '');
    sanitized = sanitized.replace(/drop\s+table/gi, '');
    sanitized = sanitized.replace(/delete\s+from/gi, '');
    sanitized = sanitized.replace(/insert\s+into/gi, '');
    sanitized = sanitized.replace(/update\s+set/gi, '');
    
    // Remove null bytes and control characters (except newlines, tabs, and carriage returns)
    sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
    
    // Limit length
    if (sanitized.length > 5000) {
      sanitized = sanitized.substring(0, 5000);
    }

    return sanitized;
  }
  
  /**
   * Sanitizes form data object
   * @param data - The form data object to sanitize
   * @returns Sanitized form data object
   */
  export function sanitizeFormData(data: {
    fullName?: string;
    email?: string;
    companyName?: string;
    mobileNumber?: string;
    serviceQuery?: string;
    challenge?: string;
    helpMessage?: string;
    privacyPolicyAgreed?: boolean | string;
  }): {
    fullName: string;
    email: string;
    companyName: string;
    mobileNumber: string | null;
    serviceQuery: string;
    challenge: string;
    helpMessage: string | null;
    privacyPolicyAgreed: boolean;
  } {
    return {
      fullName: data.fullName ? sanitizeName(data.fullName) : '',
      email: data.email ? sanitizeEmail(data.email) : '',
      companyName: data.companyName ? sanitizeString(data.companyName, 200) : '',
      mobileNumber: data.mobileNumber ? sanitizePhone(data.mobileNumber) : null,
      serviceQuery: data.serviceQuery ? sanitizeString(data.serviceQuery, 200) : '',
      challenge: data.challenge ? sanitizeString(data.challenge, 200) : '',
      helpMessage: data.helpMessage ? sanitizeMessage(data.helpMessage) : null,
      privacyPolicyAgreed: data.privacyPolicyAgreed === true || data.privacyPolicyAgreed === 'true',
    };
  }
  
  