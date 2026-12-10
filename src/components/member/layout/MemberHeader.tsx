
"use client";

import { useState } from "react";
import {
    Menu,
    Search,
    Sun,
    Moon,
    Bell,
    ChevronDown,
    UserRound,
} from "lucide-react";
import Link from "next/link";
import { useMemberTheme } from "@/context/member/MemberThemeProvider";

interface MemberHeaderProps {
    onMenuClick: () => void;
}

export default function MemberHeader({ onMenuClick }: MemberHeaderProps) {
    const { theme, toggleTheme } = useMemberTheme();
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <header
            className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b px-4 sm:px-6 lg:px-9"
            style={{
                background: "var(--member-header)",
                borderColor: "var(--member-border)",
            }}
        >
            <div className="flex min-w-0 items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-xl p-2.5 hover:bg-blue-500/10 lg:hidden"
                    aria-label="Open navigation"
                >
                    <Menu size={21} />
                </button>

                <div className="hidden items-center gap-2 rounded-xl border px-3 py-2.5 md:flex"
                    style={{ borderColor: "var(--member-border)" }}
                >
                    <Search size={17} className="opacity-40" />
                    <input
                        placeholder="Search anything..."
                        className="w-44 bg-transparent text-xs outline-none placeholder:opacity-40 lg:w-56"
                    />
                    <kbd className="rounded border px-1.5 py-0.5 text-[10px] opacity-40"
                        style={{ borderColor: "var(--member-border)" }}
                    >
                        /
                    </kbd>
                </div>

                <div className="md:hidden">
                    <p className="text-sm font-bold">Member Portal</p>
                    <p className="text-[10px] opacity-50">Your fitness space</p>
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="rounded-xl p-2.5 transition hover:bg-blue-500/10"
                >
                    {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                </button>

                <Link
                    href="/member/notifications"
                    className="relative rounded-xl p-2.5 transition hover:bg-blue-500/10"
                    aria-label="Notifications"
                >
                    <Bell size={19} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-inherit" />
                </Link>

                <div className="relative">
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-blue-500/10 sm:gap-3"
                    >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                            <UserRound size={19} />
                        </span>
                        <span className="hidden text-left sm:block">
                            <span className="block text-xs font-bold">Member</span>
                            <span className="mt-0.5 block text-[10px] opacity-50">Fitness Account</span>
                        </span>
                        <ChevronDown size={15} className="hidden opacity-50 sm:block" />
                    </button>

                    {profileOpen && (
                        <div
                            className="absolute right-0 top-14 w-48 rounded-2xl border p-2 shadow-2xl"
                            style={{
                                background: "var(--member-card)",
                                borderColor: "var(--member-border)",
                            }}
                        >
                            <Link
                                href="/member/profile"
                                onClick={() => setProfileOpen(false)}
                                className="block rounded-xl px-3 py-2.5 text-sm hover:bg-blue-500/10"
                            >
                                My Profile
                            </Link>
                            <Link
                                href="/member/settings"
                                onClick={() => setProfileOpen(false)}
                                className="block rounded-xl px-3 py-2.5 text-sm hover:bg-blue-500/10"
                            >
                                Settings
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
