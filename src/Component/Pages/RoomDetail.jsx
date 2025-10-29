import React from 'react';
import { useParams, Link } from 'react-router-dom';

// 📱 WhatsApp Info (Correct format: Country Code + Number, no symbols)
const WHATSAPP_NUMBER = "23278355416"; 

const rooms = [
    {
        id: "ocean",
        name: "Ocean View Room",
        price: 150,
        description: "Indulge in the serene beauty of the Atlantic from your private balcony. This room features a king-size bed, luxurious linens, a marble bathroom, and floor-to-ceiling windows offering a panoramic view of the coastline.",
        amenities: ["Free Wi-Fi", "Private Balcony", "Air Conditioning", "King Bed", "Minibar"],
        gallery: [
            "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&h=800&q=80",
            "https://images.unsplash.com/photo-1578683010236-d7a8e29a9947?auto=format&fit=crop&w=600&h=400&q=80",
            "https://images.unsplash.com/photo-1582234296680-e8893d5089ac?auto=format&fit=crop&w=600&h=400&q=80",
        ],
    },
    {
        id: "deluxe",
        name: "Deluxe Suite",
        price: 120,
        description: "Spacious and luxurious suite perfect for couples or solo travelers. Enjoy the separate living area, a large soaking tub, and a comfortable queen-size bed. Overlooks the quiet courtyard and gardens.",
        amenities: ["Free Wi-Fi", "Separate Living Area", "Queen Bed", "Work Desk", "Complimentary Breakfast"],
        gallery: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=800&q=80",
            "https://images.unsplash.com/photo-1560448204-6f5f3e8271a0?auto=format&fit=crop&w=600&h=400&q=80",
        ],
    },
];


const RoomDetail = () => {
    const { roomId } = useParams();
    const room = rooms.find(r => r.id === roomId);

    // --- Loading and Error States ---
    if (!room) {
        return (
            <div className="pt-10 bg-red-50 min-h-screen flex flex-col items-center justify-center p-8">
                <h1 className="text-3xl font-bold text-red-700 mb-4">Room Not Found 😔</h1>
                <p className="text-gray-600 mb-6">
                    The room with ID: <span className="font-mono bg-red-100 p-1 rounded-md">{roomId}</span> could not be located.
                </p>
                <Link to="/rooms" className="text-blue-600 hover:text-blue-800 font-medium underline">
                    Go back to the Rooms List
                </Link>
            </div>
        );
    }
    
    // 💬 WhatsApp Logic
    const bookingMessage = encodeURIComponent(
        `Hello, I would like to book the ${room.name} ($${room.price}/night) I saw on your website. My name is [Your Name], and I would like to check availability for [Start Date] to [End Date].`
    );
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${bookingMessage}`;
    
    const mainImage = room.gallery[0] || "https://placehold.co/1200x800/D1D5DB/1F2937?text=Room+Image";

    return (
        <div className=" bg-gray-50 min-h-screen pt-12"> {/* Added pt-12 for better spacing */}
            <div className="container mx-auto px-4 py-12">
                
                {/* Back Link */}
                <Link to="/rooms" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium transition duration-150">
                    <svg className="w-4 h-4 mr-1 transform -rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    Back to All Rooms
                </Link>
                
                <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-10">
                    
                    {/* Header and Booking Section */}
                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8 border-b pb-6">
                        <div className="mb-4 lg:mb-0">
                            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
                                {room.name}
                            </h1>
                            <p className="text-sm text-gray-500">Room ID: {room.id}</p>
                        </div>
                        <div className="flex flex-col items-start lg:items-end">
                            <p className="text-3xl font-extrabold text-blue-600 mb-2">
                                ${room.price} <span className="text-lg font-medium text-gray-500">/ night</span>
                            </p>
                            
                            {/* 🎯 CONVERSION: Changed button to <a> link */}
                            <a 
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full lg:w-auto px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
                            >
                                Book via WhatsApp 💬
                            </a>
                            <p className="text-xs text-gray-500 mt-1">Chat to confirm availability.</p>

                        </div>
                    </div>

                    {/* Image Gallery */}
                    <div className="mb-10">
                        <img 
                            src={mainImage} 
                            alt={`Main view of ${room.name}`} 
                            className="w-full max-h-[600px] object-cover rounded-xl shadow-lg mb-4"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/1200x800/4F46E5/ffffff?text=Image+Unavailable"; }}
                        />
                        <div className="flex space-x-4 overflow-x-auto">
                            {room.gallery.map((imgUrl, index) => (
                                <img
                                    key={index}
                                    src={imgUrl}
                                    alt={`Gallery photo ${index + 1}`}
                                    className="w-32 h-24 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity duration-200"
                                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/128x96/D1D5DB/1F2937?text=Thumb"; }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Description and Amenities */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Room Description</h2>
                            <p className="text-gray-700 leading-relaxed">
                                {room.description}
                            </p>
                        </div>
                        
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Key Amenities</h2>
                            <ul className="space-y-2 text-gray-700">
                                {room.amenities.map((amenity, index) => (
                                    <li key={index} className="flex items-center">
                                        <svg className="w-5 h-5 text-blue-500 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        {amenity}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RoomDetail;