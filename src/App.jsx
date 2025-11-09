import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProfileDetails from "./pages/ProfileDetails";
import Header from "./pages/Header";
import Footer from "./pages/Footer";

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/profile/:id" element={<ProfileDetails />} />
    </Routes>
    <Footer/>
    
    
    </>
    
  );
}

export default App;
