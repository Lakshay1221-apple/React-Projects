import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext.jsx";
import { ClerkProvider } from "@clerk/clerk-react";


import App from "./App.jsx";
import "./index.css"; // ✅ Tailwind import (correct placement)


// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key')
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <ClerkProvider publishableKey= {PUBLISHABLE_KEY} 
    afterSignOutUrl = "/" >
      <AppContextProvider>
        <App />
      </AppContextProvider>
    </ClerkProvider>
    </BrowserRouter>
  </StrictMode>
);

