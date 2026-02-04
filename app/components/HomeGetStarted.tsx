'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Header1, Body1, Header3 } from './common/typography';

export default function HomeGetStarted() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle newsletter subscription
        console.log('Newsletter subscription:', email);
        setEmail('');
    };

    return (
        <section className="relative py-16 lg:py-24 overflow-hidden">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-lg border border-white/10 bg-[#050505]/90 p-8 lg:p-12 overflow-hidden"
                    style={{
                        boxShadow:
                            "0 0 1px rgba(118, 193, 250, 0.1), inset 0 1px 0 rgba(118, 193, 250, 0.05)",
                    }}
                >
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
                        {/* Left Side - Heading and Description */}
                        <div className="flex-1 w-full lg:w-auto">
                            <Header3 className="text-gradient !font-medium">
                                Get the Raiqa Labs newsletter 
                            </Header3>
                            <Body1 className="text-secondary text-xs sm:text-sm lg:text-base mt-2">
                                Subscribe to get updates on our latest offers into your inbox every week.
                            </Body1>
                        </div>

                        {/* Right Side - Email Input and Subscribe Button */}
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">
                            
                            <button onClick={(e)=>{
                                window.open('https://form.typeform.com/to/FHeL4xhS', '_blank');
                                e.preventDefault();
                            }}
                                type="submit"
                                className="px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-transparent border border-[#76C1FA]/30 rounded-lg text-white font-medium hover:border-[#76C1FA] transition-all whitespace-nowrap w-full sm:w-auto"
                            >
                                Subscribe
                            </button>
                            
                        </form>
                    </div>

                    {/* Bottom Border Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-[#76C1FA]/30"></div>
                </motion.div>
            </div>
        </section>
    );
}

