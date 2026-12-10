
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
    type CSSProperties,
} from "react";

type AdminTheme = "dark" | "light";

const AdminThemeContext = createContext<{
    theme: AdminTheme;
    toggleTheme: () => void;
} | null>(null);

export function AdminThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<AdminTheme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("gym-admin-theme");
        if (saved === "dark" || saved === "light") setTheme(saved);
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted) localStorage.setItem("gym-admin-theme", theme);
    }, [theme, mounted]);

    const dark = theme === "dark";

    const variables = {
        "--admin-bg": dark ? "#0B1020" : "#F3F6FC",
        "--admin-sidebar": dark ? "#10182B" : "#FFFFFF",
        "--admin-card": dark ? "#151F34" : "#FFFFFF",
        "--admin-soft": dark ? "#1B2942" : "#F7F9FD",
        "--admin-border": dark ? "#293650" : "#E3E9F2",
        "--admin-text": dark ? "#F1F5FC" : "#172033",
        "--admin-muted": dark ? "#9AA9C0" : "#68778F",
        "--admin-blue": "#3977F6",
        "--admin-violet": "#8B5CF6",
        "--admin-cyan": "#22C5D9",
    } as CSSProperties;

    return (
        <AdminThemeContext.Provider
            value={{
                theme,
                toggleTheme: () =>
                    setTheme((current) => current === "dark" ? "light" : "dark"),
            }}
        >
            <div
                data-admin-theme={theme}
                style={{
                    ...variables,
                    background: "var(--admin-bg)",
                    color: "var(--admin-text)",
                    colorScheme: theme,
                    minHeight: "100vh",
                }}
            >
                {children}
            </div>
        </AdminThemeContext.Provider>
    );
}

export function useAdminTheme() {
    const context = useContext(AdminThemeContext);
    if (!context) {
        throw new Error("useAdminTheme must be used inside AdminThemeProvider");
    }
    return context;
}
