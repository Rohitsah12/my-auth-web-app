// src/App.tsx 
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Removed AuthCallback import
import DesktopSignInPage from './Pages/DesktopSigninPage'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Welcome to your Web App</h1>} /> 
        
        {/* CRITICAL: This route matches the URL opened by the Electron app */}
        <Route path="/desktop-signin" element={<DesktopSignInPage />} /> 
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;