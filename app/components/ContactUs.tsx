'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ReCAPTCHAComponent from 'react-google-recaptcha';
import { Header1, Body1 } from './common/typography';

// Type assertion for React 19 compatibility
const ReCAPTCHA = ReCAPTCHAComponent as any;
import { useContactForm } from '../machines/contact/useContactForm';
import { FormFieldData } from '../machines/contact/contactMachine';
import BodyXL from './common/typography/BodyXL';
import BodyXXL from './common/typography/BodyXXL';
import { PrimaryButtonWithShadow } from './common/buttons';

// Country codes with flags
const COUNTRY_CODES = [
    { code: '+1', flag: '🇺🇸', name: 'US/Canada' },
    { code: '+61', flag: '🇦🇺', name: 'Australia' },
    { code: '+44', flag: '🇬🇧', name: 'UK' },
    { code: '+91', flag: '🇮🇳', name: 'India' },
    { code: '+86', flag: '🇨🇳', name: 'China' },
    { code: '+81', flag: '🇯🇵', name: 'Japan' },
    { code: '+49', flag: '🇩🇪', name: 'Germany' },
    { code: '+33', flag: '🇫🇷', name: 'France' },
    { code: '+39', flag: '🇮🇹', name: 'Italy' },
    { code: '+34', flag: '🇪🇸', name: 'Spain' },
    { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
    { code: '+32', flag: '🇧🇪', name: 'Belgium' },
    { code: '+41', flag: '🇨🇭', name: 'Switzerland' },
    { code: '+46', flag: '🇸🇪', name: 'Sweden' },
    { code: '+47', flag: '🇳🇴', name: 'Norway' },
    { code: '+45', flag: '🇩🇰', name: 'Denmark' },
    { code: '+358', flag: '🇫🇮', name: 'Finland' },
    { code: '+353', flag: '🇮🇪', name: 'Ireland' },
    { code: '+351', flag: '🇵🇹', name: 'Portugal' },
    { code: '+30', flag: '🇬🇷', name: 'Greece' },
    { code: '+48', flag: '🇵🇱', name: 'Poland' },
    { code: '+420', flag: '🇨🇿', name: 'Czech Republic' },
    { code: '+43', flag: '🇦🇹', name: 'Austria' },
    { code: '+64', flag: '🇳🇿', name: 'New Zealand' },
    { code: '+27', flag: '🇿🇦', name: 'South Africa' },
    { code: '+971', flag: '🇦🇪', name: 'UAE' },
    { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
    { code: '+65', flag: '🇸🇬', name: 'Singapore' },
    { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
    { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
    { code: '+66', flag: '🇹🇭', name: 'Thailand' },
    { code: '+84', flag: '🇻🇳', name: 'Vietnam' },
    { code: '+82', flag: '🇰🇷', name: 'South Korea' },
    { code: '+852', flag: '🇭🇰', name: 'Hong Kong' },
    { code: '+886', flag: '🇹🇼', name: 'Taiwan' },
    { code: '+55', flag: '🇧🇷', name: 'Brazil' },
    { code: '+52', flag: '🇲🇽', name: 'Mexico' },
    { code: '+54', flag: '🇦🇷', name: 'Argentina' },
    { code: '+56', flag: '🇨🇱', name: 'Chile' },
    { code: '+57', flag: '🇨🇴', name: 'Colombia' },
    { code: '+51', flag: '🇵🇪', name: 'Peru' },
];

/**     
 * Modern Contact Us Component
 * Split layout with contact info on left and form on right
 */

export default function ContactUs() {
    const [localTime, setLocalTime] = useState('');
    const [countryCode, setCountryCode] = useState('+1');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null);
    const [recaptchaError, setRecaptchaError] = useState<string>('');
    const recaptchaRef = useRef<any>(null);
    const phoneNumberRef = useRef({ countryCode, phoneNumber });
    
    // Update ref when values change
    useEffect(() => {
        phoneNumberRef.current = { countryCode, phoneNumber };
    }, [countryCode, phoneNumber]);

    // Update local time every second
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            setLocalTime(`${hours}:${minutes}:${seconds}`);
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Initialize form fields
    const initialFields: Record<string, FormFieldData> = useMemo(() => ({
        fullName: {
            name: 'fullName',
            value: '',
            type: 'text',
            required: true
        },
        email: {
            name: 'email',
            value: '',
            type: 'email',
            required: true
        },
        companyName: {
            name: 'companyName',
            value: '',
            type: 'text',
            required: true
        },
        mobileNumber: {
            name: 'mobileNumber',
            value: '',
            type: 'text',
            required: false
        },
        serviceQuery: {
            name: 'serviceQuery',
            value: '',
            type: 'select',
            required: true
        },
        challenge: {
            name: 'challenge',
            value: '',
            type: 'select',
            required: true
        },
        helpMessage: {
            name: 'helpMessage',
            value: '',
            type: 'textarea',
            required: false
        },
        privacyPolicyAgreed: {
            name: 'privacyPolicyAgreed',
            value: 'false',
            type: 'text',
            required: true,
            validation: (value: string) => {
                if (value !== 'true') {
                    return 'You must agree to the privacy policy';
                }
                return null;
            }
        }
    }), []);

    const {
        formData,
        errors,
        handleChange,
        handleSubmit,
        isSubmitting,
        isSuccess,
        isError,
        errorMessage
    } = useContactForm({ fields: initialFields });

    const [privacyAgreed, setPrivacyAgreed] = useState(false);

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate reCAPTCHA
        if (!recaptchaValue) {
            setRecaptchaError('Please complete the verification');
            return;
        }
        
        setRecaptchaError('');
        
        // Ensure privacy policy value is synced before submission
        if (privacyAgreed && formData.privacyPolicyAgreed.value !== 'true') {
            handleChange('privacyPolicyAgreed', 'true');
        }
        // Combine country code and phone number using ref to get latest values
        const { countryCode: currentCode, phoneNumber: currentNumber } = phoneNumberRef.current;
        const fullMobileNumber = currentNumber.trim() ? `${currentCode} ${currentNumber.trim()}` : '';
        handleChange('mobileNumber', fullMobileNumber);
        // Use a small delay to ensure state update before submission
        setTimeout(() => {
            handleSubmit();
        }, 10);
    };

    const handleRecaptchaChange = (value: string | null) => {
        setRecaptchaValue(value);
        if (value) {
            setRecaptchaError('');
        }
    };

    // Reset reCAPTCHA on form success/error
    useEffect(() => {
        if (isSuccess || isError) {
            setRecaptchaValue(null);
            recaptchaRef.current?.reset();
        }
    }, [isSuccess, isError]);

    const getFieldError = (fieldName: string) => {
        return errors.find(err => err.field === fieldName)?.message;
    };

    return (
        <section id="contact" className="relative py-16 lg:py-24 overflow-hidden">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
                    {/* Left Column - Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="flex flex-col"
                    >
                        {/* Main Heading */}
                        <Header1 className="text-gradient !font-medium mb-4 sm:mb-6 !w-fit ">Let&apos;s talk!
                        </Header1>

                        {/* Office Section */}
                        <div className="mb-6 sm:mb-8">
                            <Body1 className="!text-gradient !w-fit text-xs sm:text-sm mb-2">Office:</Body1>
                            <Body1 className="text-secondary text-xs sm:text-sm break-words">
                                1111B S Governors Ave STE 26960
                            </Body1>
                            <Body1 className="text-secondary text-xs sm:text-sm break-words">
                                Dover, DE 19904 United States
                            </Body1>
                            <Body1 className="text-secondary text-xs sm:text-sm mt-2">
                                Local time: {localTime}
                            </Body1>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-white/10 mb-6 sm:mb-8"></div>

                        {/* Email Section */}
                        <div className="mb-6 sm:mb-8">
                            <Body1 className="text-gradient text-xs sm:text-sm w-fit mb-2">Email:</Body1>
                            <BodyXXL className="text-white  font-bold break-all">
                                hello@raiqalabs.com
                            </BodyXXL>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-white/10 mb-6 sm:mb-8"></div>

                        {/* Whatsapp Section */}
                        <div>
                            <Body1 className="text-gradient !w-fit  mb-2">Whatsapp:</Body1>
                            <BodyXXL className="text-white text-sm sm:text-base font-bold break-all">
                                +61435103670
                            </BodyXXL>
                        </div>
                    </motion.div>

                    {/* Right Column - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6">
                            {/* Full Name */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.fullName.value}
                                    onChange={(e) => {
                                        // Client-side sanitization: only allow letters, spaces, hyphens, apostrophes
                                        const sanitized = e.target.value.replace(/[^a-zA-Z\s\-'àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]/g, '');
                                        if (sanitized.length <= 100) {
                                            handleChange('fullName', sanitized);
                                        }
                                    }}
                                    placeholder="John Evans"
                                    required
                                    minLength={2}
                                    maxLength={100}
                                    pattern="[a-zA-Z\s'àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ-]{2,100}"
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700"
                                />
                                {getFieldError('fullName') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('fullName')}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    value={formData.email.value}
                                    onChange={(e) => {
                                        // Client-side sanitization: remove invalid email characters
                                        const sanitized = e.target.value.replace(/[^a-zA-Z0-9.!#$%&'*+/=?^_`{|}~@-]/g, '');
                                        if (sanitized.length <= 254) {
                                            handleChange('email', sanitized);
                                        }
                                    }}
                                    placeholder="john@xyz.com"
                                    required
                                    minLength={5}
                                    maxLength={254}
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700"
                                />
                                {getFieldError('email') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('email')}</p>
                                )}
                            </div>

                            {/* Company Name */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                    Company Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.companyName.value}
                                    onChange={(e) => {
                                        const sanitized = e.target.value.replace(/[<>]/g, '');
                                        if (sanitized.length <= 200) {
                                            handleChange('companyName', sanitized);
                                        }
                                    }}
                                    placeholder="Your Company Ltd."
                                    required
                                    maxLength={200}
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700"
                                />
                                {getFieldError('companyName') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('companyName')}</p>
                                )}
                            </div>

                            {/* Mobile Number */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                    Mobile Number (with country code)
                                </label>
                                <div className="flex gap-2">
                                    {/* Country Code Selector */}
                                    <div className="relative flex-shrink-0">
                                        {/* Display flag outside select for better rendering */}
                                        <span 
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-lg z-10 pointer-events-none"
                                            style={{ fontFamily: '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Emoji", "EmojiOne Color", "Android Emoji", sans-serif' }}
                                        >
                                            {COUNTRY_CODES.find(c => c.code === countryCode)?.flag || '🇺🇸'}
                                        </span>
                                        <select
                                            value={countryCode}
                                            onChange={(e) => setCountryCode(e.target.value)}
                                            className="pl-10 pr-8 py-2.5 sm:py-3 bg-transparent border border-brand-neutral rounded-md text-white focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all appearance-none cursor-pointer hover:border-brand-primary text-sm sm:text-base min-w-[110px]"
                                        >
                                            {COUNTRY_CODES.map((country) => (
                                                <option key={country.code} value={country.code} className="bg-gray-900">
                                                    {country.code}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary pointer-events-none z-10" />
                                    </div>
                                    {/* Phone Number Input */}
                                    <div className="relative flex-1">
                                        <input
                                            type="tel"
                                            value={phoneNumber}
                                            onChange={(e) => {
                                                // Client-side sanitization: only allow digits, spaces, hyphens, parentheses
                                                const sanitized = e.target.value.replace(/[^0-9\s\-()]/g, '');
                                                if (sanitized.length <= 20) {
                                                    setPhoneNumber(sanitized);
                                                }
                                            }}
                                            placeholder="(415) 555-0198"
                                            minLength={0}
                                            maxLength={20}
                                            pattern="[0-9\s\-()]+"
                                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700"
                                        />
                                    </div>
                                </div>
                                {getFieldError('mobileNumber') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('mobileNumber')}</p>
                                )}
                            </div>

                            {/* Service Query */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                    What service is your query about? <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.serviceQuery.value}
                                    onChange={(e) => handleChange('serviceQuery', e.target.value)}
                                    required
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700"
                                >
                                    <option value="" className="bg-gray-900">Select a service</option>
                                    <option value="Content Creation" className="bg-gray-900">Content Creation</option>
                                    <option value="Strategy and Planning" className="bg-gray-900">Strategy and Planning</option>
                                    <option value="Full Stack Creative Engine" className="bg-gray-900">Full Stack Creative Engine</option>
                                    <option value="Not Sure Yet (I need guidance)" className="bg-gray-900">Not Sure Yet (I need guidance)</option>
                                </select>
                                {getFieldError('serviceQuery') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('serviceQuery')}</p>
                                )}
                            </div>

                            {/* Challenge */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                    What challenge are you facing today? <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.challenge.value}
                                    onChange={(e) => handleChange('challenge', e.target.value)}
                                    required
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700"
                                >
                                    <option value="" className="bg-gray-900">Select a challenge</option>
                                    <option value="I do not have enough time to create content" className="bg-gray-900">I do not have enough time to create content</option>
                                    <option value="My brand feels inconsistent across platforms" className="bg-gray-900">My brand feels inconsistent across platforms</option>
                                    <option value="I am not sure what to post" className="bg-gray-900">I am not sure what to post</option>
                                    <option value="My content is not getting results" className="bg-gray-900">My content is not getting results</option>
                                    <option value="I need a clear marketing strategy" className="bg-gray-900">I need a clear marketing strategy</option>
                                    <option value="I want a faster and more efficient creative workflow" className="bg-gray-900">I want a faster and more efficient creative workflow</option>
                                    <option value="I want someone to handle everything for me" className="bg-gray-900">I want someone to handle everything for me</option>
                                    <option value="Other (please specify)" className="bg-gray-900">Other (please specify)</option>
                                </select>
                                {getFieldError('challenge') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('challenge')}</p>
                                )}
                            </div>

                            {/* Help Message */}
                            <div>
                                <label className="block text-xs sm:text-sm font-medium text-white mb-2">
                                    How can we help you today?
                                </label>
                                <textarea
                                    value={formData.helpMessage.value}
                                    onChange={(e) => {
                                        // Client-side sanitization: remove HTML tags and script content
                                        let sanitized = e.target.value;
                                        sanitized = sanitized.replace(/<[^>]*>/g, ''); // Remove HTML tags
                                        sanitized = sanitized.replace(/javascript:/gi, ''); // Remove javascript: protocol
                                        sanitized = sanitized.replace(/on\w+\s*=/gi, ''); // Remove event handlers
                                        if (sanitized.length <= 5000) {
                                            handleChange('helpMessage', sanitized);
                                        }
                                    }}
                                    placeholder="Tell us what you need and our team will get back to you shortly."
                                    rows={5}
                                    maxLength={5000}
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-brand-neutral bg-transparent rounded-md text-white placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-all duration-700 resize-y"
                                />
                                {getFieldError('helpMessage') && (
                                    <p className="mt-1 text-xs sm:text-sm text-red-500">{getFieldError('helpMessage')}</p>
                                )}
                            </div>

                            {/* Privacy Policy Checkbox */}
                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="privacyPolicy"
                                    checked={privacyAgreed}
                                    onChange={(e) => {
                                        const checked = e.target.checked;
                                        setPrivacyAgreed(checked);
                                        handleChange('privacyPolicyAgreed', checked ? 'true' : 'false');
                                    }}
                                    required
                                    className="mt-1 mr-2 w-4 h-4 text-brand-primary bg-transparent border-brand-neutral rounded focus:ring-brand-primary focus:ring-2"
                                />
                                <label htmlFor="privacyPolicy" className="text-xs sm:text-sm text-white">
                                    I agree to our{' '}
                                    <a 
                                        href="https://www.raiqalabs.com/privacy-policy" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-brand-primary hover:underline"
                                    >
                                        privacy policy
                                    </a>
                                    <span className="text-red-500">*</span>
                                </label>
                            </div>
                            {getFieldError('privacyPolicyAgreed') && (
                                <p className="text-xs sm:text-sm text-red-500">{getFieldError('privacyPolicyAgreed')}</p>
                            )}

                            {/* reCAPTCHA */}
                            <div>
                                <ReCAPTCHA
                                    ref={recaptchaRef}
                                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'}
                                    onChange={handleRecaptchaChange}
                                    theme="dark"
                                />
                                {recaptchaError && (
                                    <p className="mt-2 text-xs sm:text-sm text-red-500">{recaptchaError}</p>
                                )}
                            </div>

                            {/* Success/Error Messages */}
                            {isSuccess && (
                                <div className="p-4 bg-green-900/20 border border-green-500/50 rounded-lg">
                                    <Body1 className="text-green-400 text-sm">
                                        Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
                                    </Body1>
                                </div>
                            )}

                            {isError && (
                                <div className="px-4 py-2 bg-red-900/20 border border-red-500/50 rounded-lg">
                                    <Body1 className="text-red-400 !text-sm" addAnimation={false}>
                                        {errorMessage || 'An error occurred. Please try again.'}
                                    </Body1>
                                </div>
                            )}

                            {/* Submit Button */}
                            <PrimaryButtonWithShadow
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full "
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit'}
                                </PrimaryButtonWithShadow>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

