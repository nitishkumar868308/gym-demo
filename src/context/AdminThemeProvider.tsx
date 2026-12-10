
"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";

export default function AdminThemeProvider({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeProvider scope="admin" defaultTheme="dark">
            {children}
        </ThemeProvider>
    );
}
