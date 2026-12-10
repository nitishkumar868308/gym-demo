
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    UserRound,
    CreditCard,
    ClipboardList,
    CalendarDays,
    UsersRound,
    Dumbbell,
    ChartNoAxesCombined,
    Bell,
    Settings,
    LogOut,
    X,
    Zap,
} from "lucide-react";

const navigation = [
    {
        title: "OVERVIEW",
        items: [
            { label: "Dashboard", href: "/member", icon: LayoutDashboard },
            { label: "My Profile", href: "/member/profile", icon: UserRound },
        ],
    },
    {
        title: "MY FITNESS",
        items: [
            { label: "My Membership", href: "/member/membership", icon: CreditCard },
            { label: "Membership Plans", href: "/member/plans", icon: ClipboardList },
            { label: "Classes", href: "/member/classes", icon: CalendarDays },
            { label: "My Bookings", href: "/member/bookings", icon: CalendarDays },
            { label: "Trainers", href: "/member/trainers", icon: UsersRound },
            { label: "Workout Plans", href: "/member/workouts", icon: Dumbbell },
            { label: "Attendance", href: "/member/attendance", icon: ChartNoAxesCombined },
        ],
    },
    {
        title: "PREFERENCES",
        items: [
            { label: "Notifications", href: "/member/notifications", icon: Bell },
            { label: "Settings", href: "/member/settings", icon: Settings },
        ],
    },
];

interface MemberSidebarProps {
    open: boolean;
    onClose: () => void;
}

export default function MemberSidebar({ open, onClose }: MemberSidebarProps) {
    const pathname = usePathname();

    return (
        <>
            {open && (
                <button
                    aria-label="Close navigation"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
                style={{
                    background: "var(--member-sidebar)",
                    borderColor: "var(--member-border)",
                }}
            >
                <div
                    className="flex h-[82px] items-center justify-between border-b px-6"
                    style={{ borderColor: "var(--member-border)" }}
                >
                    <Link href="/member" className="flex items-center gap-3" onClick={onClose}>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/25">
                            <Zap size={23} fill="currentColor" />
                        </span>
                        <span>
                            <span className="block text-lg font-black tracking-tight">
                                GYMFIT<span className="text-blue-500">.</span>
                            </span>
                            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">
                                Member Portal
                            </span>
                        </span>
                    </Link>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 opacity-60 hover:opacity-100 lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
                    {navigation.map((group) => (
                        <div key={group.title}>
                            <p className="mb-3 px-3 text-[10px] font-extrabold tracking-[0.18em] opacity-40">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active =
                                        item.href === "/member"
                                            ? pathname === "/member"
                                            : pathname === item.href ||
                                            pathname.startsWith(`${item.href}/`);

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={onClose}
                                            className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-all ${active
                                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                                    : "opacity-65 hover:bg-blue-500/10 hover:text-blue-500 hover:opacity-100"
                                                }`}
                                        >
                                            <Icon size={18} strokeWidth={2} />
                                            <span>{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="border-t p-4" style={{ borderColor: "var(--member-border)" }}>
                    <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-4 text-white">
                        <p className="text-sm font-bold">Keep Going!</p>
                        <p className="mt-1 text-xs leading-5 text-white/75">
                            Every workout brings you closer to your goals.
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
                            <div className="h-full w-3/4 rounded-full bg-white" />
                        </div>
                        <p className="mt-2 text-[10px] font-semibold text-white/75">
                            YOUR FITNESS JOURNEY
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            localStorage.removeItem("gym-demo-session-v1");
                            window.location.href = "/";
                        }}
                        className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
