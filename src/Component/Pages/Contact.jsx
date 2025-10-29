import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../Navbar';

// --- Contact Details ---
const WHATSAPP_NUMBER = "23278355416"; 
const EMAIL_ADDRESS = "reservations@beachhotel.com";
const LOCATION_ADDRESS = "123 Coastal Road, Freetown, Sierra Leone";

// --- ICONS (Unchanged) ---
const PhoneIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" /></svg>
);
const MailIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 4v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7" /></svg>
);
const LocationIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
const WhatsAppIcon = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.038 2.001A10.038 10.038 0 001.99 12.038a10.038 10.038 0 0010.048 10.048h.001a10.038 10.038 0 0010.048-10.048A10.038 10.038 0 0012.038 2.001zm3.877 13.911a.7.7 0 01-.486.602l-.001.001a.715.715 0 01-.397.126h-.002c-.105.003-.211-.011-.314-.045a.73.73 0 01-.58-.337l-.001-.001c-.13-.232-.236-.464-.316-.697-.08-.232-.14-.464-.18-.696-.04-.232-.08-.464-.12-.697-.04-.232-.078-.464-.118-.696l-.001-.001c-.027-.08-.05-.16-.07-.238-.02-.078-.04-.156-.058-.235-.018-.078-.035-.156-.05-.235-.015-.078-.03-.156-.042-.234-.012-.078-.025-.156-.035-.235-.01-.078-.02-.156-.03-.235-.01-.078-.02-.156-.03-.234-.009-.078-.018-.156-.027-.235-.009-.078-.018-.156-.026-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235-.008-.078-.016-.156-.024-.234-.008-.078-.016-.156-.024-.235z" fillRule="evenodd" clipRule="evenodd"/></svg>
);


const Contact = () => {
    
    // Construct the WhatsApp link with a simple greeting
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like to inquire about a booking or have a question about the hotel.")}`;

    // --- GOOGLE MAPS EMBED CODE FOR LUMLEY BEACH, FREETOWN (React/Tailwind adapted) ---
    const googleMapEmbedSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15764.120610052345!2d-13.25368385!3d8.472718999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf0423c8e5fa183f%3A0x6b498f3e580a6534!2sLumley%20Beach!5e0!3m2!1sen!2ssl!4v1701389230536!5m2!1sen!2ssl";

    return (
        <>
            <Navbar />
            <div className="pt-24 bg-gray-50 min-h-screen font-inter">
                <div className="container mx-auto px-4 py-12 lg:py-16">
                    
                    <motion.header 
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                            Get in Touch
                        </h1>
                        <p className="text-xl text-gray-600">
                            We are here to assist you with your booking and any questions you may have.
                        </p>
                    </motion.header>

                    {/* --- Contact Details Section --- */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                        
                        {/* 1. WhatsApp / Phone */}
                        <motion.div 
                            className="bg-white p-6 rounded-2xl shadow-xl text-center border-t-4 border-green-500"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <WhatsAppIcon className="w-12 h-12 text-green-600 mx-auto mb-3" />
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">WhatsApp Reservations</h3>
                            <p className="text-gray-600 mb-4">The fastest way to confirm availability and book.</p>
                            <a 
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors shadow-md gap-2"
                            >
                                <PhoneIcon className="w-5 h-5"/>
                                Chat Now on +{WHATSAPP_NUMBER}
                            </a>
                        </motion.div>

                        {/* 2. Email Address */}
                        <motion.div 
                            className="bg-white p-6 rounded-2xl shadow-xl text-center border-t-4 border-blue-500"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <MailIcon className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Email Us</h3>
                            <p className="text-gray-600 mb-4">For general inquiries and corporate accounts.</p>
                            <a 
                                href={`mailto:${EMAIL_ADDRESS}`}
                                className="text-blue-600 hover:text-blue-800 font-medium break-words"
                            >
                                {EMAIL_ADDRESS}
                            </a>
                        </motion.div>

                        {/* 3. Address / Location */}
                        <motion.div 
                            className="bg-white p-6 rounded-2xl shadow-xl text-center border-t-4 border-yellow-500"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <LocationIcon className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Location</h3>
                            <p className="text-gray-600 font-medium">
                                {LOCATION_ADDRESS}
                            </p>
                            <a 
                                href="https://maps.app.goo.gl/YourActualMapLink" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-block text-sm text-yellow-600 hover:text-yellow-800 underline"
                            >
                                Get Directions
                            </a>
                        </motion.div>
                    </div>

                    {/* --- Map & Contact Form --- */}
                    <div className="lg:grid lg:grid-cols-2 lg:gap-10">
                        
                        {/* Map Section - NOW WITH LIVE SIERRA LEONE MAP */}
                        <motion.div
                            className="mb-10 lg:mb-0"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true, amount: 0.4 }}
                        >
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Us</h2>
                            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border-4 border-white">
                                <iframe 
                                    // Live map of Lumley Beach, Freetown, Sierra Leone
                                    src={googleMapEmbedSrc}
                                    style={{ border: 0 }} // Correct React style object
                                    allowFullScreen="" 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="w-full h-full" // Responsive classes for Tailwind
                                    title="Hotel Location Map"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Simple Contact Form */}
                        <motion.div
                            className="bg-white p-8 rounded-2xl shadow-2xl"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true, amount: 0.4 }}
                        >
                            <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
                            <form className="space-y-4">
                                <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500" required />
                                <input type="email" placeholder="Your Email" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500" required />
                                <textarea placeholder="Your Message" rows="4" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500" required></textarea>
                                <motion.button 
                                    type="submit" 
                                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    whileHover={{ scale: 1.02 }} 
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Send Message
                                </motion.button>
                                {/* <p className="text-xs text-gray-500 text-center pt-2">Note: This form is a placeholder and requires backend integration to send emails.</p> */}
                            </form>
                        </motion.div>
                    </div>

                </div>
            </div>
            </>
    );
};

export default Contact;