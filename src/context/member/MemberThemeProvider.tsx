
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
    type CSSProperties,
} from "react";

type MemberTheme = "light" | "dark";

interface MemberThemeContextType {
    theme: MemberTheme;
    toggleTheme: () => void;
}

const MemberThemeContext = createContext<MemberThemeContextType | null>(null);

export function MemberThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<MemberTheme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("gym-member-theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted) localStorage.setItem("gym-member-theme", theme);
    }, [theme, mounted]);

    const dark = theme === "dark";

    const themeStyle = {
        "--member-bg": dark ? "#0B1120" : "#F4F7FC",
        "--member-sidebar": dark ? "#111A2D" : "#FFFFFF",
        "--member-header": dark ? "rgba(17,26,45,0.94)" : "rgba(255,255,255,0.94)",
        "--member-card": dark ? "#151F33" : "#FFFFFF",
        "--member-card-soft": dark ? "#1B2940" : "#F8FAFF",
        "--member-border": dark ? "#26334A" : "#E5EAF3",
        "--member-text": dark ? "#F1F5F9" : "#172033",
        "--member-muted": dark ? "#94A3B8" : "#64748B",
        "--member-accent": "#4967FF",
        "--member-accent-soft": dark ? "rgba(73,103,255,0.16)" : "#EEF1FF",
    } as CSSProperties;

    return (
        <MemberThemeContext.Provider
            value={{
                theme,
                toggleTheme: () =>
                    setTheme((current) => (current === "dark" ? "light" : "dark")),
            }}
        >
            <div
                data-member-theme={theme}
                className="min-h-screen transition-colors duration-300"
                style={{
                    ...themeStyle,
                    background: "var(--member-bg)",
                    color: "var(--member-text)",
                    colorScheme: theme,
                }}
            >
                {children}
            </div>
        </MemberThemeContext.Provider>
    );
}

export function useMemberTheme() {
    const context = useContext(MemberThemeContext);
    if (!context) {
        throw new Error("useMemberTheme must be used inside MemberThemeProvider");
    }
    return context;
}
