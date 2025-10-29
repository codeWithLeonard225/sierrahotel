// RoomData.jsx
import { WifiIcon, ACIcon, BreakfastIcon, ViewIcon } from "./Icons";

// Room Data (Integrated)
export const rooms = [
  {
    id: "ocean",
    name: "Ocean View Room",
    price: 150,
    description: "Indulge in the serene beauty of the Atlantic from your private balcony. This room offers unparalleled views and a calming atmosphere, perfect for a relaxing getaway. Featuring a king-size bed and luxury linens.",
    gallery: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185160-b6f705573426?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0b02?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80", // Placeholder replacement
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
    description: "Spacious and luxurious suite perfect for couples or solo travelers. Enjoy the modern decor and separate living area, providing ultimate comfort and privacy during your stay.",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611871131356-896f1f740d9e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477488-c70a8d6e3c5e?auto=format&fit=crop&w=1200&q=80", // Added image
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
