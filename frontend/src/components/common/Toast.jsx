import React from 'react';
import { Toaster } from 'react-hot-toast';

export const CustomToaster = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#131112',
          color: '#FFFFFF',
          border: '1px solid #2D2B2C',
          borderRadius: '1rem',
          padding: '12px 16px',
          boxShadow: '0 10px 30px -10px rgba(39, 154, 241, 0.25)',
          fontSize: '0.875rem',
          fontFamily: "'IBM Plex Mono', monospace",
          fontWeight: 500,
        },
        success: {
          iconTheme: {
            primary: '#279AF1',
            secondary: '#FFFFFF',
          },
        },
        error: {
          iconTheme: {
            primary: '#EF4444',
            secondary: '#FFFFFF',
          },
        },
      }}
    />
  );
};

export default CustomToaster;
