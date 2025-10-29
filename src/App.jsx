
import React from 'react';
// Import the necessary components from react-router-dom
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your page and layout components
import Navbar from "./Component/Navbar";
import Home from "./Component/Pages/HeroSection";
import Room from "./Component/Pages/Room"; // The Room detail page component
import RoomsList from './Component/Pages/RoomsList';
import RoomDetail from './Component/Pages/RoomDetail';
import Contact from './Component/Pages/Contact';
import About from './Component/Pages/About';


export default function App() {
  return (
    <Router>
     
      {/* <Navbar /> */}
      <Routes>
        {/* Route for the Home page (path is '/') */}
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<RoomsList />} />
        {/* This route uses a URL parameter (:roomId) to load the detail component */}
        <Route path="/rooms/:roomId" element={<RoomDetail />} />
        
       
        <Route path="/room/:roomId" element={<Room />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        
        {/* You can add a 404/Catch-all route here if desired */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>
  );
}