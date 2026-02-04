import { NextRequest, NextResponse } from 'next/server';
import { decryptData } from '@/app/lib/encryption';
import { prisma } from '@/lib/prisma';
import { sanitizeFormData } from '@/app/utils/sanitize';
import { validateFormData as validateFormDataSecure } from '@/app/utils/validation';

// Rate limiting (basic implementation)
const RATE_LIMIT = {
  windowMs: 60 * 1000, // 1 minute
  max: 5 // 5 requests per minute
};

const ipRequests = new Map<string, { count: number; resetTime: number }>();

// Function to check rate limit
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const requestData = ipRequests.get(ip);
  
  if (!requestData || now > requestData.resetTime) {
    // First request or reset window
    ipRequests.set(ip, { count: 1, resetTime: now + RATE_LIMIT.windowMs });
    return true;
  }
  
  if (requestData.count >= RATE_LIMIT.max) {
    // Rate limit exceeded
    return false;
  }
  
  // Increment count
  requestData.count += 1;
  ipRequests.set(ip, requestData);
  return true;
}

// Enhanced validation with security checks
function validateFormData(data: any): string[] {
  // Use comprehensive validation utility
  const validation = validateFormDataSecure({
    fullName: data.fullName,
    email: data.email,
    companyName: data.companyName,
    mobileNumber: data.mobileNumber,
    serviceQuery: data.serviceQuery,
    challenge: data.challenge,
    helpMessage: data.helpMessage,
    privacyPolicyAgreed: data.privacyPolicyAgreed,
  });

  return validation.errors;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
               request.headers.get('x-real-ip') || 
               'unknown';
    
    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, message: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    // Check content type
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        { success: false, message: 'Invalid content type' },
        { status: 400 }
      );
    }
    
    // Get request body with size limit
    let body;
    try {
      const text = await request.text();
      
      // Limit request body size (10KB max)
      if (text.length > 10 * 1024) {
        return NextResponse.json(
          { success: false, message: 'Request too large' },
          { status: 413 }
        );
      }
      
      body = JSON.parse(text);
    } catch (parseError) {
      return NextResponse.json(
        { success: false, message: 'Invalid JSON format' },
        { status: 400 }
      );
    }
    
    // Make sure the encrypted data is provided
    if (!body.encryptedData) {
      return NextResponse.json(
        { success: false, message: 'Invalid request format' },
        { status: 400 }
      );
    }
    
    // Decrypt the data
    let formData;
    try {
      formData = await decryptData(body.encryptedData);
    } catch (decryptError) {
      console.error('Decryption error:', decryptError);
      return NextResponse.json(
        { success: false, message: 'Invalid request data' },
        { status: 400 }
      );
    }

    // Type check - ensure formData is an object
    if (!formData || typeof formData !== 'object' || Array.isArray(formData)) {
      return NextResponse.json(
        { success: false, message: 'Invalid request format' },
        { status: 400 }
      );
    }
    
    // Validate the form data with comprehensive security checks
    const validationErrors = validateFormData(formData);
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Validation failed', errors: validationErrors },
        { status: 400 }
      );
    }
    
    // Sanitize the form data
    const sanitizedData = sanitizeFormData(formData);
    
    // Validate required fields after sanitization
    if (!sanitizedData.email || sanitizedData.email.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }
    
    if (!sanitizedData.fullName || sanitizedData.fullName.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Full name is required' },
        { status: 400 }
      );
    }
    
    if (!sanitizedData.serviceQuery || sanitizedData.serviceQuery.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Service query is required' },
        { status: 400 }
      );
    }
    
    if (!sanitizedData.challenge || sanitizedData.challenge.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Challenge is required' },
        { status: 400 }
      );
    }
    
    if (!sanitizedData.privacyPolicyAgreed) {
      return NextResponse.json(
        { success: false, message: 'You must agree to the privacy policy' },
        { status: 400 }
      );
    }
    
    // Additional validation after sanitization
    if (!sanitizedData.fullName || sanitizedData.fullName.length < 2) {
      return NextResponse.json(
        { success: false, message: 'Full name is too short' },
        { status: 400 }
      );
    }

    if (!sanitizedData.email || !sanitizedData.email.includes('@')) {
      return NextResponse.json(
        { success: false, message: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Save to database using Prisma (parameterized queries prevent SQL injection)
    try {
      await prisma.contactRaiqalabsForms.create({
        data: {
          fullName: sanitizedData.fullName,
          email: sanitizedData.email,
          companyName: sanitizedData.companyName,
          mobileNumber: sanitizedData.mobileNumber,
          serviceQuery: sanitizedData.serviceQuery,
          challenge: sanitizedData.challenge,
          helpMessage: sanitizedData.helpMessage,
          privacyPolicyAgreed: sanitizedData.privacyPolicyAgreed,
        },
      });
      
      // Return success response
      return NextResponse.json(
        { success: true, message: 'Your message has been sent successfully!' },
        { status: 200 }
      );
    } catch (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json(
        { success: false, message: 'Failed to save your message. Please try again later.' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error handling contact form submission:', error);
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}

// Optional: Handle preflight requests for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
} 