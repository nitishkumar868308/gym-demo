
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Activity, BarChart3, Bell, BookOpen, CalendarCheck,
    CalendarDays, ChevronLeft, ClipboardList, Dumbbell,
    FileText, LayoutDashboard, LogOut, MessageSquare,
    Settings, ShieldCheck, Users, UserRound, UserCog,
    X, Globe, CreditCard,
} from "lucide-react";
import { logoutDemoUser } from "@/lib/auth/demoAuth";

const groups = [
    {
        label: "OVERVIEW",
        items: [
            { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
        ],
    },
    {
        label: "MANAGEMENT",
        items: [
            { label: "Members", href: "/admin/members", icon: Users },
            { label: "Membership Plans", href: "/admin/plans", icon: CreditCard },
            { label: "Membership Requests", href: "/admin/requests", icon: ClipboardList },
            { label: "Trainers", href: "/admin/trainers", icon: UserRound },
            { label: "Programs & Classes", href: "/admin/classes", icon: Dumbbell },
            { label: "Class Bookings", href: "/admin/bookings", icon: CalendarDays },
            { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
        ],
    },
    {
        label: "INSIGHTS & CONTENT",
        items: [
            { label: "Reports & Analytics", href: "/admin/reports", icon: BarChart3 },
            { label: "Website Content", href: "/admin/content", icon: Globe },
            { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
            { label: "Notifications", href: "/admin/notifications", icon: Bell },
            { label: "Activity Logs", href: "/admin/activity", icon: Activity },
        ],
    },
    {
        label: "PREFERENCES",
        items: [
            { label: "Admin Profile", href: "/admin/profile", icon: UserCog },
            { label: "Settings", href: "/admin/settings", icon: Settings },
        ],
    },
];

export default function AdminSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const pathname = usePathname();
    const router = useRouter();

    const logout = () => {
        logoutDemoUser();
        onClose();
        router.push("/");
    };

    return (
        <>
            {open && (
                <button
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[278px] flex-col border-r transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
                style={{
                    background: "var(--admin-sidebar)",
                    borderColor: "var(--admin-border)",
                }}
            >
                <div
                    className="flex h-[78px] items-center justify-between border-b px-6"
                    style={{ borderColor: "var(--admin-border)" }}
                >
                    <Link href="/admin" className="flex items-center gap-3" onClick={onClose}>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/20">
                            <Dumbbell size={22} />
                        </span>
                        <span>
                            <strong className="block text-xl font-black tracking-tight">
                                GYMFIT<span className="text-blue-500">.</span>
                            </strong>
                            <small style={{ color: "var(--admin-muted)" }} className="text-[9px] font-bold tracking-[0.22em]">
                                ADMIN CONTROL
                            </small>
                        </span>
                    </Link>
                    <button className="lg:hidden" onClick={onClose} aria-label="Close menu">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-5">
                    {groups.map((group) => (
                        <div key={group.label} className="mb-6">
                            <p
                                className="mb-2 px-3 text-[10px] font-extrabold tracking-[0.18em]"
                                style={{ color: "var(--admin-muted)" }}
                            >
                                {group.label}
                            </p>
                            <nav className="space-y-1">
                                {group.items.map((item) => {
                                    const active = item.href === "/admin"
                                        ? pathname === "/admin"
                                        : pathname === item.href || pathname.startsWith(`${item.href}/`);
                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={onClose}
                                            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-all"
                                            style={{
                                                color: active ? "#FFFFFF" : "var(--admin-muted)",
                                                background: active
                                                    ? "linear-gradient(100deg,#3477F6,#7654E8)"
                                                    : "transparent",
                                                boxShadow: active ? "0 8px 20px rgba(57,119,246,.2)" : "none",
                                            }}
                                        >
                                            <Icon size={18} />
                                            <span>{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>
                    ))}
                </div>

                <div className="border-t p-4" style={{ borderColor: "var(--admin-border)" }}>
                    <div
                        className="mb-3 rounded-xl border p-3"
                        style={{ background: "var(--admin-soft)", borderColor: "var(--admin-border)" }}
                    >
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={17} className="text-blue-500" />
                            <span className="text-xs font-bold">Admin workspace</span>
                        </div>
                        <p className="mt-1 text-[10px]" style={{ color: "var(--admin-muted)" }}>
                            Manage your fitness club
                        </p>
                    </div>
                    <button
                        onClick={logout}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-500 hover:bg-rose-500/10"
                    >
                        <LogOut size={18} /> Sign out
                    </button>
                </div>
            </aside>
        </>
    );
}
