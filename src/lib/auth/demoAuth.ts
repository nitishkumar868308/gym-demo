
import {
    getDatabase,
    saveDatabase,
} from "@/lib/storage/database";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { seedAdmin } from "@/data/seed";
import type {
    AdminProfile,
    DemoSession,
    Member,
} from "@/data/types";

export type AuthResult =
    | { success: true; role: "admin" | "member"; userId: string }
    | { success: false; message: string };

const DEMO_ADMIN = {
    email: "admin@gymfit.com",
    password: "Admin@123",
};

const DEMO_MEMBER = {
    id: "DEMO-MEMBER-001",
    name: "Demo Customer",
    email: "member@gymfit.com",
    phone: "+91 98765 43210",
    password: "Member@123",
};

function getAdminProfile(): AdminProfile {
    if (typeof window === "undefined") return seedAdmin;

    const stored = localStorage.getItem(STORAGE_KEYS.admin);

    if (stored) {
        try {
            return JSON.parse(stored) as AdminProfile;
        } catch {
            // Fall back to the default demo admin.
        }
    }

    const admin: AdminProfile = {
        ...seedAdmin,
        email: DEMO_ADMIN.email,
        password: DEMO_ADMIN.password,
    };

    localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify(admin));
    return admin;
}

function createSession(userId: string, role: "admin" | "member") {
    const session: DemoSession = {
        userId,
        role,
        loginAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
}

function normalizePhone(value: string) {
    return value.replace(/\D/g, "");
}

function ensureDemoMember(): Member {
    const database = getDatabase();

    let member = database.members.find(
        (item) =>
            item.email.trim().toLowerCase() === DEMO_MEMBER.email
    );

    if (!member) {
        member = {
            id: DEMO_MEMBER.id,
            name: DEMO_MEMBER.name,
            email: DEMO_MEMBER.email,
            phone: DEMO_MEMBER.phone,
            password: DEMO_MEMBER.password,
            planId: null,
            startDate: null,
            expiryDate: null,
            status: "active",
            joinedAt: new Date().toISOString(),
        };

        saveDatabase({
            ...database,
            members: [member, ...database.members],
        });

        return member;
    }

    // Keep the demo account usable even if its stored password was changed.
    if (member.password !== DEMO_MEMBER.password) {
        member = {
            ...member,
            password: DEMO_MEMBER.password,
        };

        saveDatabase({
            ...database,
            members: database.members.map((item) =>
                item.id === member!.id ? member! : item
            ),
        });
    }

    return member;
}

export function loginDemoUser(
    identifier: string,
    password: string
): AuthResult {
    if (typeof window === "undefined") {
        return { success: false, message: "Login is not available." };
    }

    const cleanIdentifier = identifier.trim().toLowerCase();

    if (!cleanIdentifier || !password) {
        return {
            success: false,
            message: "Please enter your email/phone and password.",
        };
    }

    const admin = getAdminProfile();

    const isDemoAdmin =
        cleanIdentifier === DEMO_ADMIN.email &&
        password === DEMO_ADMIN.password;

    const isSavedAdmin =
        cleanIdentifier === admin.email.trim().toLowerCase() &&
        password === admin.password;

    if (isDemoAdmin || isSavedAdmin) {
        createSession("admin", "admin");

        return {
            success: true,
            role: "admin",
            userId: "admin",
        };
    }

    // Ensure the fixed demo customer exists before checking credentials.
    const demoMember = ensureDemoMember();

    const isDemoMember =
        cleanIdentifier === DEMO_MEMBER.email ||
        normalizePhone(cleanIdentifier) === normalizePhone(DEMO_MEMBER.phone);

    if (isDemoMember && password === DEMO_MEMBER.password) {
        createSession(demoMember.id, "member");

        return {
            success: true,
            role: "member",
            userId: demoMember.id,
        };
    }

    const database = getDatabase();

    const member = database.members.find((item) => {
        const emailMatch =
            item.email.trim().toLowerCase() === cleanIdentifier;

        const phoneMatch =
            normalizePhone(item.phone) === normalizePhone(identifier);

        return (emailMatch || phoneMatch) && item.password === password;
    });

    if (!member) {
        return {
            success: false,
            message: "Invalid email/phone or password.",
        };
    }

    createSession(member.id, "member");

    return {
        success: true,
        role: "member",
        userId: member.id,
    };
}

export function registerDemoMember(values: {
    name: string;
    email: string;
    phone: string;
    password: string;
}): AuthResult {
    if (typeof window === "undefined") {
        return {
            success: false,
            message: "Registration is not available.",
        };
    }

    const database = getDatabase();

    const email = values.email.trim().toLowerCase();
    const phone = values.phone.trim();

    const alreadyExists = database.members.some(
        (member) =>
            member.email.trim().toLowerCase() === email ||
            normalizePhone(member.phone) === normalizePhone(phone)
    );

    if (alreadyExists) {
        return {
            success: false,
            message: "An account with this email or phone already exists.",
        };
    }

    const newMember: Member = {
        id: `MEM-${Date.now()}`,
        name: values.name.trim(),
        email,
        phone,
        password: values.password,
        planId: null,
        startDate: null,
        expiryDate: null,
        status: "pending",
        joinedAt: new Date().toISOString(),
    };

    saveDatabase({
        ...database,
        members: [newMember, ...database.members],
    });

    createSession(newMember.id, "member");

    return {
        success: true,
        role: "member",
        userId: newMember.id,
    };
}

export function logoutDemoUser() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEYS.session);
    }
}

export function getDemoSession(): DemoSession | null {
    if (typeof window === "undefined") return null;

    const stored = localStorage.getItem(STORAGE_KEYS.session);

    if (!stored) return null;

    try {
        return JSON.parse(stored) as DemoSession;
    } catch {
        return null;
    }
}
