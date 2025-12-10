// src/pages/DesktopSignInPage.tsx (CORRECTED)
import React, { useEffect, useRef } from 'react'; // 🚨 IMPORT useRef
import { motion } from 'framer-motion';

// Type declarations for Google Identity Services
declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential?: string }) => void;
            auto_select?: boolean;
          }) => void;
          prompt: () => void;
        };
      };
    };
  }
}

const CUSTOM_PROTOCOL = 'pifocus-app';

const DesktopSignInPage: React.FC = () => {
  //  1. Create a ref to track if GSI has been initialized
  const initialized = useRef(false);
  
  const triggerDeepLink = (id_token: string) => {
    const deepLinkUrl = `${CUSTOM_PROTOCOL}://auth?id_token=${id_token}`;
    console.log("Deep link triggered:", deepLinkUrl);
    window.location.href = deepLinkUrl;
  };

  useEffect(() => {
    // 🚨 2. Check the flag: If already initialized, do nothing.
    if (initialized.current) {
        return;
    }
    
    // Safety check for GSI library load
    if (typeof window.google === 'undefined' || !window.google.accounts || !window.google.accounts.id) {
        console.error("Google Identity Services library not loaded.");
        return;
    }
    
    window.google.accounts.id.initialize({
      client_id: "165364914812-2dg5l3ovfqpv2mifmf0omper5js9ltqb.apps.googleusercontent.com", 
      callback: (response) => {
        if (response.credential) {
          triggerDeepLink(response.credential);
        } else {
          console.error("GSI Login failed: No credential returned.");
        }
      },
    });

    window.google.accounts.id.prompt();
    
    // 🚨 3. Set the flag to prevent future executions
    initialized.current = true;

  }, []); // Empty dependency array means it runs once (logically)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Securing Connection...
        </h2>
        <p className="text-gray-600 mb-6">
          Please wait while we securely transfer you back to the application.
        </p>
        
        <div id="signInDiv" className="flex justify-center"></div>

        <p className="mt-8 text-sm text-gray-500">
            Checking credentials securely...
        </p>
      </motion.div>
    </div>
  );
};

export default DesktopSignInPage;