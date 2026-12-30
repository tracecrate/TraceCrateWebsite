"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      containerStyle={{
        top: 24,
        right: 24,
        left: 24,
        zIndex: 99999,
      }}
      toastOptions={{
        duration: 4000,

        style: {
          background: "#ffffff",
          color: "#111111",
          padding: "16px 20px",
          borderRadius: "14px",
          fontSize: "14px",
          fontWeight: 500,
          maxWidth: "380px",
          border: "1px solid #e5e5e5",
          boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
        },

        success: {
          duration: 4000,
          iconTheme: {
            primary: "#16a34a",
            secondary: "#ffffff",
          },
        },

        error: {
          duration: 5000,
          iconTheme: {
            primary: "#dc2626",
            secondary: "#ffffff",
          },
        },
      }}
    />
  );
}
