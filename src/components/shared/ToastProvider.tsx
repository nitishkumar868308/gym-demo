
"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
    return (
        <Toaster
            position="top-right"
            containerStyle={{
                zIndex: 999999,
            }}
            toastOptions={{
                duration: 3500,
                style: {
                    zIndex: 999999,
                    borderRadius: "12px",
                    padding: "14px 18px",
                    fontSize: "14px",
                    fontWeight: 600,
                    background: "#FFFFFF",
                    color: "#172033",
                    boxShadow: "0 12px 35px rgba(0,0,0,0.20)",
                },
                success: {
                    iconTheme: {
                        primary: "#65A30D",
                        secondary: "#FFFFFF",
                    },
                },
                error: {
                    iconTheme: {
                        primary: "#DC2626",
                        secondary: "#FFFFFF",
                    },
                },
            }}
        />
    );
}
