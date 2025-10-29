import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../Navbar';


// --- Images (Placeholders) ---
// Replace these URLs with actual, high-quality images of your hotel/staff/beach
const HERO_IMAGE_URL = "data:image/jpeg;base64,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"; // Luxury Beach view
const FOUNDER_IMAGE_URL = "images/me.jpg"; // Professional portrait
const AMENITY_IMAGE_URL = "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&h=400&q=80"; // Pool or lounge area

// --- Icons for Amenities ---
const BeachIcon = (props) => (<svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 19L5 5" stroke="red" /></svg>);
const PoolIcon = (props) => (<svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.586a2 2 0 012.828 0L20 7a2 2 0 010 2.828l-8 8A2 2 0 019.172 17L6 13.828a2 2 0 010-2.828l8-8z" /></svg>);
const RestaurantIcon = (props) => (<svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l2-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.769.74 1.769H17M12 17v-6" /></svg>);
const WifiIcon = (props) => (<svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7M12 5v14" /></svg>);


const About = () => {

    const amenities = [
        { icon: BeachIcon, name: "Private Beach Access", description: "Direct access to pristine, exclusive beachfront for all guests." },
        { icon: PoolIcon, name: "Infinity Pool", description: "A stunning ocean-view infinity pool with a dedicated sun deck." },
        { icon: RestaurantIcon, name: "Fine Dining & Bar", description: "Savor exquisite local and international cuisine at our waterfront restaurant." },
        { icon: WifiIcon, name: "Free High-Speed Wi-Fi", description: "Stay connected with complimentary access throughout the entire resort." },
    ];
    
    return (
        <>
            <Navbar />
            <div className="pt-24 bg-white min-h-screen font-inter">
                
                {/* --- 1. Hero / Header Section --- */}
                <div className="relative h-96 overflow-hidden">
                    <img 
                        src={HERO_IMAGE_URL} 
                        alt="Beach Hotel exterior and beach" 
                        className="w-full h-full object-cover brightness-75"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                        <motion.h1 
                            className="text-6xl font-extrabold text-white text-center tracking-tight drop-shadow-lg"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Our Story
                        </motion.h1>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-16 lg:py-24">
                    
                    {/* --- 2. Mission & Vision Section (Central Text) --- */}
                    <div className="max-w-4xl mx-auto text-center mb-20">
                        <motion.p 
                            className="text-lg text-green-600 font-semibold uppercase tracking-wider mb-3"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            Mission Statement
                        </motion.p>
                        <motion.h2 
                            className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            Creating Unforgettable Coastal Experiences in Sierra Leone.
                        </motion.h2>
                        <motion.p 
                            className="text-xl text-gray-600 leading-relaxed"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            Since opening our doors in 2005, Beach Hotel has been committed to providing a sanctuary of luxury and tranquility. We blend warm Sierra Leonean hospitality with world-class service, ensuring every guest enjoys a truly restorative and unique experience by the Atlantic Ocean.
                        </motion.p>
                    </div>

                    <hr className="my-16 border-gray-200" />

                    {/* --- 3. Heritage / Founder Section --- */}
                    <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center mb-20">
                        <motion.div
                            className="order-2 lg:order-1"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true, amount: 0.4 }}
                        >
                            <span className="text-sm text-yellow-600 font-semibold uppercase mb-2 block">Our Heritage</span>
                            <h3 className="text-3xl font-bold text-gray-800 mb-4">A Local Visionary's Dream</h3>
                            <p className="text-gray-600 mb-4">
                                Beach Hotel was founded by **Fatima Jalloh**, a native of Freetown, who envisioned a resort that not only showcased the natural beauty of the coast but also actively supported local communities. The hotel operates on principles of sustainability and cultural immersion.
                            </p>
                            <p className="text-gray-600 italic border-l-4 border-yellow-500 pl-4 py-2">
                                "Our service is more than hospitality; it is an invitation to experience the heart and soul of Sierra Leone." - Fatima Jalloh, Founder.
                            </p>
                        </motion.div>
                        <motion.div
                            className="mt-8 lg:mt-0 order-1 lg:order-2"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true, amount: 0.4 }}
                        >
                            <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-2xl">
                                <img src={FOUNDER_IMAGE_URL} alt="Founder portrait" className="w-full h-full object-cover" />
                            </div>
                        </motion.div>
                    </div>

                    <hr className="my-16 border-gray-200" />
                    
                    {/* --- 4. Key Amenities / Why Choose Us --- */}
                    <div className="text-center mb-12">
                         <motion.h2 
                            className="text-4xl font-extrabold text-gray-900 mb-3"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            Why Choose Beach Hotel?
                        </motion.h2>
                        <motion.p 
                            className="text-xl text-gray-600"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            The perfect blend of luxury, location, and genuine care.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {amenities.map((item, index) => (
                            <motion.div 
                                key={item.name}
                                className="bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                <item.icon className="w-10 h-10 text-blue-600 mb-4 mx-auto" />
                                <h4 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h4>
                                <p className="text-gray-600 text-sm">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );
};

export default About;