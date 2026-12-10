
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

export type Theme = "light" | "dark";
export type ThemeScope = "website" | "admin";

interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
    mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
    children: ReactNode;
    scope: ThemeScope;
    defaultTheme?: Theme;
}

export function ThemeProvider({
    children,
    scope,
    defaultTheme = "light",
}: ThemeProviderProps) {
    const storageKey = `gym-${scope}-theme`;

    const [theme, setThemeState] = useState<Theme>(defaultTheme);
    const [mounted, setMounted] = useState(false);

    // Load saved theme
    useEffect(() => {
        try {
            const savedTheme = localStorage.getItem(storageKey);

            if (savedTheme === "light" || savedTheme === "dark") {
                setThemeState(savedTheme);
            }
        } catch {
            // Continue with default theme if storage is unavailable.
        }

        setMounted(true);
    }, [storageKey]);

    // Persist theme
    useEffect(() => {
        if (!mounted) return;

        try {
            localStorage.setItem(storageKey, theme);
        } catch {
            // Theme remains available in React state.
        }
    }, [theme, mounted, storageKey]);

    // Sync theme between browser tabs
    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key !== storageKey) return;

            if (event.newValue === "light" || event.newValue === "dark") {
                setThemeState(event.newValue);
            }
        };

        window.addEventListener("storage", handleStorage);

        return () => {
            window.removeEventListener("storage", handleStorage);
        };
    }, [storageKey]);

    const setTheme = useCallback((nextTheme: Theme) => {
        setThemeState(nextTheme);
    }, []);

    const toggleTheme = useCallback(() => {
        setThemeState((current) =>
            current === "dark" ? "light" : "dark"
        );
    }, []);

    return (
        <ThemeContext.Provider
            value={{ theme, toggleTheme, setTheme, mounted }}
        >
            <div
                data-theme={theme}
                data-theme-scope={scope}
                className="theme-scope min-h-screen"
            >
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}
