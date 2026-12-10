
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";

export default function ThemeToggle() {
    const { theme, toggleTheme, mounted } = useTheme();

    if (!mounted) {
        return (
            <div className="h-10 w-10 rounded-full theme-surface-secondary" />
        );
    }

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            title={`Switch to ${isDark ? "light" : "dark"} theme`}
            className="theme-surface theme-text theme-border flex h-10 w-10 items-center justify-center rounded-full border transition hover:scale-105"
        >
            {isDark ? (
                <Sun size={19} />
            ) : (
                <Moon size={19} />
            )}
        </button>
    );
}
