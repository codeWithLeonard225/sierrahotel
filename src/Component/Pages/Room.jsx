// Room.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// --- WhatsApp Info (Correct format: Country Code + Number, no symbols)
const WHATSAPP_NUMBER = "23278355416";

// --- Icons & Sample Room Data ---
const WifiIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.59v.883M9.75 16.59v.883M11.389 16.59v.883M12.75 14.25v2.223M8.111 14.25v2.223M9.75 14.25v2.223M11.389 14.25v2.223M13.25 10.75v3.5M8.111 10.75v3.5M9.75 10.75v3.5M11.389 10.75v3.5M14.25 7.75v7.5M8.111 7.75v7.5M9.75 7.75v7.5M11.389 7.75v7.5" />
    </svg>
);
const ACIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);
const BreakfastIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.765l-2.112 4.223A1.996 1 0 0115.111 17H8l1.439-4.316 2.585 1.549a.998.998 0 001.352-.375zM12 21V3m0 0h12v18H0V3h12z" />
    </svg>
);
const ViewIcon = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.55 3.033A1 1 0 0121 14.504V19a1 1 0 01-1 1H4a1 1 0 01-1-1v-4.496a1 1 0 011.45-1.071L9 10m0 0a3 3 0 116 0" />
    </svg>
);

// Sample rooms data 
const rooms = [
    {
        id: "ocean",
        name: "Ocean View Room",
        price: 150,
        description: "Indulge in the serene beauty of the Atlantic from your private balcony...",
        gallery: [
            "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1560185160-b6f705573426?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0b02?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1594246830768-45e542c3d5e2?auto=format&fit=crop&w=1200&q=80", 
        ],
        amenities: [
            { name: "Free High-Speed WiFi", icon: WifiIcon },
            { name: "Air Conditioning", icon: ACIcon },
            { name: "Complimentary Breakfast", icon: BreakfastIcon },
            { name: "Private Ocean View Balcony", icon: ViewIcon },
        ],
        size: "45 sqm",
        maxGuests: 2,
    },
    {
        id: "deluxe",
        name: "Deluxe Suite",
        price: 120,
        description: "Spacious and luxurious suite perfect for couples or solo travelers...",
        gallery: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1611871131356-896f1f740d9e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1594246830768-45e542c3d5e2?auto=format&fit=crop&w=1200&q=80",
        ],
        amenities: [
            { name: "Free High-Speed WiFi", icon: WifiIcon },
            { name: "Air Conditioning", icon: ACIcon },
            { name: "Complimentary Breakfast", icon: BreakfastIcon },
        ],
        size: "50 sqm",
        maxGuests: 2,
    },
];

// Custom Star (unchanged)
const CustomStar = ({ className = "w-5 h-5" }) => (
    <svg className={`text-yellow-500 ${className}`} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.691h4.915c.969 0 1.371 1.24.588 1.81l-3.974 2.887a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.974-2.887a1 1 0 00-1.176 0l-3.974 2.887c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.012 10.1c-.783-.57-.381-1.81.588-1.81h4.915a1 1 0 00.95-.691l1.518-4.674z" />
    </svg>
);


// 🖼️ Image Gallery Modal Component (unchanged)
const ImageGalleryModal = ({ images, currentIndex, onSetIndex, onClose }) => {
    const nextImage = () => {
        onSetIndex((currentIndex + 1) % images.length);
    };

    const prevImage = () => {
        onSetIndex((currentIndex - 1 + images.length) % images.length);
    };

    // Handle keyboard navigation (Escape, Arrow Left/Right)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight") nextImage();
            else if (e.key === "ArrowLeft") prevImage();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex, images.length, onClose]);


    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white text-3xl p-2 bg-black/50 rounded-full hover:bg-black/70 z-50 transition-colors"
                aria-label="Close Gallery"
            >
                &times;
            </button>

            {/* Main Image View */}
            <div className="relative w-full max-w-7xl h-[calc(100vh-120px)] flex items-center justify-center mb-4">
                {/* Navigation Buttons */}
                <button
                    onClick={prevImage}
                    className="absolute left-0 sm:left-4 z-10 p-3 bg-black/40 text-white rounded-full hover:bg-black/60 transition-colors disabled:opacity-50"
                    aria-label="Previous Image"
                    disabled={images.length <= 1}
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>

                <AnimatePresence initial={false} mode="wait">
                    <motion.img
                        key={currentIndex}
                        src={images[currentIndex]}
                        alt={`Room View ${currentIndex + 1}`}
                        className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                    />
                </AnimatePresence>

                <button
                    onClick={nextImage}
                    className="absolute right-0 sm:right-4 z-10 p-3 bg-black/40 text-white rounded-full hover:bg-black/60 transition-colors disabled:opacity-50"
                    aria-label="Next Image"
                    disabled={images.length <= 1}
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="w-full max-w-7xl flex overflow-x-auto space-x-2 p-2 justify-center">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        onClick={() => onSetIndex(index)}
                        className={`w-20 h-16 object-cover object-center rounded-lg shadow-md cursor-pointer transition-all border-2 ${index === currentIndex ? "border-blue-500 scale-110" : "border-transparent opacity-70 hover:opacity-100"}`}
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/80x64/D1D5DB/1F2937?text=Thumb"; }}
                    />
                ))}
            </div>

            {/* Image Counter */}
            <p className="mt-2 text-gray-300 font-semibold">{currentIndex + 1} / {images.length}</p>
        </motion.div>
    );
};


const Room = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const roomData = rooms.find((r) => r.id === roomId);

    const [mainImage, setMainImage] = useState(roomData?.gallery[0] || "");
    const [bookingDetails, setBookingDetails] = useState({ checkIn: "", checkOut: "", guests: 1 });
    // const [isBooked, setIsBooked] = useState(false); // Removed: No longer needed for simulated booking
    const [showModal, setShowModal] = useState(false); 
    const [modalMessage, setModalMessage] = useState("");
    
    // 🖼️ NEW GALLERY STATE
    const [showGallery, setShowGallery] = useState(false); 
    const [currentModalIndex, setCurrentModalIndex] = useState(0);

    useEffect(() => {
        if (roomData && roomData.gallery.length > 0) {
            setMainImage(roomData.gallery[0]);
        }
    }, [roomData]);

    if (!roomData) return <div className="min-h-screen pt-20 flex items-center justify-center text-xl font-semibold">Room not found.</div>;

    const handleThumbnailClick = (imageURL) => {
        setMainImage(imageURL);
        // Sync the current modal index with the thumbnail that was clicked
        const index = roomData.gallery.findIndex(img => img === imageURL);
        setCurrentModalIndex(index !== -1 ? index : 0);
    };
    
    // 🖼️ NEW: Function to open the fullscreen gallery
    const openFullscreenGallery = () => {
        // Ensure the modal starts on the currently displayed main image
        const index = roomData.gallery.findIndex(img => img === mainImage);
        setCurrentModalIndex(index !== -1 ? index : 0);
        setShowGallery(true);
    };

    const handleInputChange = (e) => setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });

    // 🎯 CONVERSION: Handle booking logic to open WhatsApp
    const handleBookingSubmit = (e) => {
        e.preventDefault();
        
        // 1. Basic validation
        if (!bookingDetails.checkIn || !bookingDetails.checkOut) {
            setModalMessage("Please select both check-in and check-out dates.");
            setShowModal(true);
            return;
        }

        // 2. Construct and URL-encode the message
        const message = encodeURIComponent(
            `Hello, I want to reserve the ${roomData.name} (${roomData.size}) for ${bookingDetails.guests} guest(s). ` + 
            `\nCheck-in: ${bookingDetails.checkIn} ` + 
            `\nCheck-out: ${bookingDetails.checkOut} ` + 
            `\n\nPlease confirm availability and total price. Thank you.`
        );

        // 3. Construct the full WhatsApp URL
        const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

        // 4. Open the WhatsApp link
        window.open(whatsappLink, '_blank');
        
        // Optional: Provide feedback to the user after they click
        setModalMessage("You are being redirected to WhatsApp to complete your reservation request!");
        setShowModal(true);
    };

    // Standard Alert Modal (unchanged)
    const Modal = () => (
        <div className={`fixed inset-0 bg-black/50 z-50 flex items-center justify-center ${showModal ? "block" : "hidden"}`} onClick={() => setShowModal(false)}>
            <motion.div
                className="bg-white p-6 rounded-xl shadow-2xl max-w-sm mx-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
            >
                <h4 className="text-xl font-bold mb-3 text-blue-600">Reservation Inquiry</h4>
                <p className="text-gray-700 mb-4">{modalMessage}</p>
                <button onClick={() => setShowModal(false)} className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition-colors">
                    Close
                </button>
            </motion.div>
        </div>
    );

    return (
        <div className="pt-20 bg-gray-50 min-h-screen font-inter relative">
            <Modal />
            
            {/* 🖼️ Fullscreen Image Gallery Modal (unchanged) */}
            <AnimatePresence>
                {showGallery && (
                    <ImageGalleryModal
                        images={roomData.gallery}
                        currentIndex={currentModalIndex}
                        onSetIndex={setCurrentModalIndex}
                        onClose={() => setShowGallery(false)}
                    />
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => navigate(-1)}
                className="fixed top-6 left-6 z-50 inline-flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                ← Back
            </motion.button>

            <div className="container mx-auto px-4 py-12">
                <motion.header className="mb-10 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-2">{roomData.name}</h1>
                    <div className="flex justify-center items-center text-lg text-gray-600">
                        <span className="font-semibold text-blue-600 mr-2">${roomData.price}</span>/night
                        <span className="mx-3 text-gray-400">|</span>
                        <div className="flex text-yellow-500">{[...Array(5)].map((_, i) => <CustomStar key={i} className="w-4 h-4" />)}</div>
                    </div>
                </motion.header>

                <div className="lg:grid lg:grid-cols-3 lg:gap-10">
                    {/* Gallery (unchanged) */}
                    <motion.div className="lg:col-span-2 mb-8 lg:mb-0" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        {/* Main Image - CLICKABLE */}
                        <motion.img
                            key={mainImage}
                            src={mainImage}
                            alt={roomData.name}
                            onClick={openFullscreenGallery} 
                            className="w-full h-96 object-cover object-center rounded-3xl shadow-xl mb-4 border-4 border-white cursor-pointer hover:opacity-90 transition-opacity" 
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/1200x960/4F46E5/ffffff?text=Click+to+View+Gallery"; }}
                        />

                        {/* Thumbnails (unchanged) */}
                        <div className="grid grid-cols-4 gap-3">
                            {roomData.gallery.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`Gallery ${index + 1}`}
                                    onClick={() => handleThumbnailClick(img)}
                                    className={`w-full h-24 object-cover object-center rounded-lg shadow-md cursor-pointer transition-all ${img === mainImage ? "border-4 border-blue-600 ring-2 ring-blue-300 scale-105" : "border-2 border-transparent hover:opacity-90"}`}
                                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x240/D1D5DB/1F2937?text=Thumb"; }}
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Booking Form with WhatsApp Integration */}
                    <motion.aside className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-2xl border border-blue-100 sticky top-32 h-fit" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">Reserve Your Stay</h3>
                        <form onSubmit={handleBookingSubmit} className="space-y-4">
                            <label className="block text-sm font-medium text-gray-700">Check-in Date</label>
                            <input type="date" name="checkIn" value={bookingDetails.checkIn} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500" />
                            <label className="block text-sm font-medium text-gray-700">Check-out Date</label>
                            <input type="date" name="checkOut" value={bookingDetails.checkOut} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500" />
                            <label className="block text-sm font-medium text-gray-700">Guests</label>
                            <select name="guests" value={bookingDetails.guests} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-xl appearance-none focus:ring-blue-500 focus:border-blue-500">
                                {[...Array(roomData.maxGuests)].map((_, i) => <option key={i+1} value={i+1}>{i+1} Guest(s){i+1 === roomData.maxGuests && " (Max)"}</option>)}
                            </select>
                            
                            {/* 🎯 CONVERSION: Changed button to submit the form which calls the WhatsApp logic */}
                            <motion.button type="submit" className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                Book via WhatsApp 💬 - ${roomData.price}
                            </motion.button>
                            <p className="text-xs text-gray-500 mt-1 text-center">Your dates will be pre-filled in the chat.</p>

                        </form>
                    </motion.aside>
                </div>

                {/* Room Details (unchanged) */}
                <div className="mt-12 lg:mt-20">
                    <div className="lg:grid lg:grid-cols-3 lg:gap-10">
                        <motion.section className="lg:col-span-2 mb-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.5 }}>
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">About the {roomData.name}</h2>
                            <p className="text-gray-600 leading-relaxed mb-6">{roomData.description}</p>
                            <div className="flex flex-wrap items-center space-x-6 text-gray-700 font-medium bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                <p className="flex items-center">📏 <span className="font-semibold ml-1">Size:</span> {roomData.size}</p>
                                <p className="flex items-center">👥 <span className="font-semibold ml-1">Max Guests:</span> {roomData.maxGuests}</p>
                            </div>
                        </motion.section>

                        <motion.section className="lg:col-span-1" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true, amount: 0.5 }}>
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">Room Amenities</h2>
                            <ul className="space-y-3">
                                {roomData.amenities.map((amenity, index) => (
                                    <li key={index} className="flex items-center text-gray-600 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                                        <amenity.icon className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0" />
                                        <span>{amenity.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Room;