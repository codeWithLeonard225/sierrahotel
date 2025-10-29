// RoomsList.jsx

import React from "react";
// Removed Link import as it's no longer used for navigation, but kept if you need it for other routes
// import { Link } from "react-router-dom"; 
import Navbar from "../Navbar";


// 💡 CORRECTION: Removed the '+' from the phone number for wa.me compatibility.
// WhatsApp API prefers: Country Code + Area Code + Number, with no symbols.
const WHATSAPP_NUMBER = "23278355416"; 

const rooms = [
    {
        id: "ocean",
        name: "Ocean View Room",
        price: 150,
        description: "Indulge in the serene beauty of the Atlantic from your private balcony...",
        gallery: [
            "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&h=400&q=80",
        ],
    },
    {
        id: "deluxe",
        name: "Deluxe Suite",
        price: 120,
        description: "Spacious and luxurious suite perfect for couples or solo travelers...",
        gallery: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&h=400&q=80",
        ],
    },
];

const RoomsList = () => {
    
    return (
        <>
            <Navbar />
        
            <div className="pt-24 bg-gray-50 min-h-screen">
                <div className="container mx-auto px-4 py-12">
                    <header className="mb-12 text-center">
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
                            Explore Our Luxury Rooms
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Discover the perfect sanctuary for your stay, offering unparalleled comfort and stunning views.
                        </p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {rooms.map((room) => {
                            // 1. URL-encode the message text
                            const message = encodeURIComponent(
                                `Hello, I am interested in booking the ${room.name} (${room.id}). Please send me the availability and reservation details.`
                            );
                            
                            // 2. Construct the full WhatsApp URL
                            const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

                            return (
                                <a 
                                    key={room.id} 
                                    href={whatsappLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="block bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                                    aria-label={`Book ${room.name} via WhatsApp`}
                                >
                                    <img 
                                        src={room.gallery[0]} 
                                        alt={room.name} 
                                        className="w-full h-64 object-cover object-center"
                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/D1D5DB/1F2937?text=Room+Image"; }}
                                    />
                                    <div className="p-6">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{room.name}</h2>
                                        <p className="text-gray-600 mb-4 line-clamp-3">{room.description}</p>
                                        <div className="flex justify-between items-center">
                                            <p className="text-xl font-extrabold text-blue-600">
                                                ${room.price} <span className="text-sm font-medium text-gray-500">/ night</span>
                                            </p>
                                            <button 
                                                className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition pointer-events-none"
                                                aria-label={`Chat to book ${room.name}`}
                                            >
                                                Book via WhatsApp
                                            </button>
                                        </div>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default RoomsList;