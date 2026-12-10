
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { GymDatabase } from "@/data/types";
import {
    getDatabase,
    saveDatabase,
} from "@/lib/storage/database";
import {
    DATABASE_EVENT,
    STORAGE_KEYS,
} from "@/lib/storage/keys";

interface AppDataContextValue {
    database: GymDatabase | null;
    loading: boolean;
    refresh: () => void;
    updateData: (
        updater: (current: GymDatabase) => GymDatabase
    ) => void;
}

const AppDataContext =
    createContext<AppDataContextValue | null>(null);

export default function AppDataProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [database, setDatabase] = useState<GymDatabase | null>(null);
    const [loading, setLoading] = useState(true);

    const refresh = useCallback(() => {
        setDatabase(getDatabase());
        setLoading(false);
    }, []);

    useEffect(() => {
        refresh();

        const handleUpdate = () => refresh();

        const handleStorage = (event: StorageEvent) => {
            if (
                event.key === STORAGE_KEYS.database ||
                event.key === null
            ) {
                refresh();
            }
        };

        window.addEventListener(DATABASE_EVENT, handleUpdate);
        window.addEventListener("storage", handleStorage);

        return () => {
            window.removeEventListener(DATABASE_EVENT, handleUpdate);
            window.removeEventListener("storage", handleStorage);
        };
    }, [refresh]);

    const updateData = useCallback(
        (updater: (current: GymDatabase) => GymDatabase) => {
            const current = getDatabase();
            const updated = updater(current);

            saveDatabase(updated);
            setDatabase(updated);
        },
        []
    );

    return (
        <AppDataContext.Provider
            value={{ database, loading, refresh, updateData }}
        >
            {children}
        </AppDataContext.Provider>
    );
}

export function useAppData(): AppDataContextValue {
    const context = useContext(AppDataContext);

    if (!context) {
        throw new Error(
            "useAppData must be used inside AppDataProvider"
        );
    }

    return context;
}
