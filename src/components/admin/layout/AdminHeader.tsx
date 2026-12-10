
"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Menu, Moon, Search, Sun, UserCircle2 } from "lucide-react";
import { useAdminTheme } from "@/context/admin/AdminThemeProvider";

export default function AdminHeader({
    onMenuClick,
}: {
    onMenuClick: () => void;
}) {
    const { theme, toggleTheme } = useAdminTheme();
    const [search, setSearch] = useState("");

    return (
        <header
            className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b px-4 sm:px-7"
            style={{
                background: "var(--admin-sidebar)",
                borderColor: "var(--admin-border)",
            }}
        >
            <div className="flex min-w-0 items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-xl p-2 lg:hidden"
                    style={{ background: "var(--admin-soft)" }}
                    aria-label="Open menu"
                >
                    <Menu size={20} />
                </button>
                <div className="hidden min-w-[250px] items-center gap-2 rounded-xl border px-3 py-2.5 md:flex"
                    style={{ borderColor: "var(--admin-border)", background: "var(--admin-soft)" }}>
                    <Search size={17} style={{ color: "var(--admin-muted)" }} />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search dashboard..."
                        className="w-full bg-transparent text-xs outline-none"
                        style={{ color: "var(--admin-text)" }}
                    />
                    <kbd className="rounded border px-1.5 py-0.5 text-[9px]" style={{ borderColor: "var(--admin-border)", color: "var(--admin-muted)" }}>⌘ K</kbd>
                </div>
                <div className="md:hidden">
                    <p className="text-sm font-extrabold">GYMFIT Admin</p>
                    <p className="text-[10px]" style={{ color: "var(--admin-muted)" }}>Control center</p>
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="rounded-xl border p-2.5 transition hover:scale-105"
                    style={{ borderColor: "var(--admin-border)", background: "var(--admin-soft)" }}
                >
                    {theme === "dark"
                        ? <Sun size={18} className="text-amber-400" />
                        : <Moon size={18} className="text-blue-600" />}
                </button>
                <Link
                    href="/admin/notifications"
                    aria-label="Notifications"
                    className="relative rounded-xl border p-2.5"
                    style={{ borderColor: "var(--admin-border)", background: "var(--admin-soft)" }}
                >
                    <Bell size={18} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-[var(--admin-sidebar)]" />
                </Link>
                <Link href="/admin/profile" className="flex items-center gap-2 rounded-xl border p-1.5 sm:pl-2.5"
                    style={{ borderColor: "var(--admin-border)", background: "var(--admin-soft)" }}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                        <UserCircle2 size={19} />
                    </span>
                    <span className="hidden text-left sm:block">
                        <strong className="block text-xs">Administrator</strong>
                        <small style={{ color: "var(--admin-muted)" }} className="text-[10px]">Super Admin</small>
                    </span>
                </Link>
            </div>
        </header>
    );
}
