
"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";

export default function WebsiteThemeProvider({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeProvider scope="website" defaultTheme="dark">
            {children}
        </ThemeProvider>
    );
}
