
import type { GymDatabase } from "@/data/types";
import { seedDatabase } from "@/data/seed";
import {
    DATABASE_EVENT,
    STORAGE_KEYS,
} from "./keys";

export function initializeDatabase(): GymDatabase {
    if (typeof window === "undefined") {
        return seedDatabase;
    }

    const existing = localStorage.getItem(STORAGE_KEYS.database);

    if (existing) {
        try {
            return JSON.parse(existing) as GymDatabase;
        } catch {
            localStorage.removeItem(STORAGE_KEYS.database);
        }
    }

    localStorage.setItem(
        STORAGE_KEYS.database,
        JSON.stringify(seedDatabase)
    );

    return seedDatabase;
}

export function getDatabase(): GymDatabase {
    if (typeof window === "undefined") {
        return seedDatabase;
    }

    return initializeDatabase();
}

export function saveDatabase(database: GymDatabase): void {
    if (typeof window === "undefined") return;

    localStorage.setItem(
        STORAGE_KEYS.database,
        JSON.stringify(database)
    );

    window.dispatchEvent(new Event(DATABASE_EVENT));
}

export function updateDatabase(
    updater: (current: GymDatabase) => GymDatabase
): GymDatabase {
    const current = getDatabase();
    const updated = updater(current);

    saveDatabase(updated);

    return updated;
}
