import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from 'react-router-dom';
import {
  Navbar,
  NavbarContent,
  NavbarItem,
  Button,
} from "@nextui-org/react";
// Import a carousel library
import "react-responsive-carousel/lib/styles/carousel.min.css";
import './App.css';
import RoutesConfig from "./RoutesConfig";
import { AuthProvider } from "./context/AuthContext";
import MyNavbar from "./pages/navbar";

export default function App() {

  const WORDS = ["Heritage", "Innovation", "Vision"]; // Words to transition
  const [index, setIndex] = useState(0);
  const [isFollowed, setIsFollowed] = React.useState(false);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % WORDS.length);
    }, 2000); // Change text every 2 seconds

    return () => clearInterval(intervalId); // Cleanup interval
  }, []);

  return (
    <>
    <AuthProvider>
      
        <MyNavbar />
        <RoutesConfig />
     
    </AuthProvider>
    </>
  );

}
