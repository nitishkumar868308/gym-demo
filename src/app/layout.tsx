
import type { Metadata } from "next";
import AppDataProvider from "@/context/AppDataProvider";
import "./globals.css";
import ToastProvider from "@/components/shared/ToastProvider";

export const metadata: Metadata = {
  title: {
    default: "GYMFIT | Premium Fitness Club",
    template: "%s | GYMFIT",
  },
  description:
    "Train stronger, live healthier. Discover premium fitness programs, expert trainers and memberships at GYMFIT.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppDataProvider>
          <ToastProvider />
          {children}
        </AppDataProvider>
      </body>
    </html>
  );
}
