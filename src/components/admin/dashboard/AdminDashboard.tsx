
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Activity, ArrowDownRight, ArrowRight, ArrowUpRight,
    CalendarCheck, CalendarDays, CreditCard, Dumbbell,
    Users, Wallet,
} from "lucide-react";
import {
    Area, AreaChart, CartesianGrid, ResponsiveContainer,
    Tooltip, XAxis, YAxis, BarChart, Bar,
} from "recharts";
import { getDatabase } from "@/lib/storage/database";
import type { GymDatabase } from "@/data/types";

const weeklyData = [
    { day: "Mon", members: 34, visits: 28 },
    { day: "Tue", members: 42, visits: 35 },
    { day: "Wed", members: 38, visits: 32 },
    { day: "Thu", members: 55, visits: 46 },
    { day: "Fri", members: 48, visits: 41 },
    { day: "Sat", members: 68, visits: 59 },
    { day: "Sun", members: 52, visits: 44 },
];

function MetricCard({
    title, value, detail, icon: Icon, color,
}: {
    title: string;
    value: string | number;
    detail: string;
    icon: React.ElementType;
    color: string;
}) {
    return (
        <div className="rounded-2xl border p-5 transition hover:-translate-y-1"
            style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--admin-muted)" }}>{title}</p>
                    <h3 className="mt-3 text-3xl font-black tracking-tight">{value}</h3>
                    <p className="mt-2 text-[11px]" style={{ color: "var(--admin-muted)" }}>{detail}</p>
                </div>
                <span className="rounded-xl p-3" style={{ background: `${color}20`, color }}>
                    <Icon size={21} />
                </span>
            </div>
        </div>
    );
}

export default function AdminDashboard() {
    const [db, setDb] = useState<GymDatabase | null>(null);

    useEffect(() => {
        setDb(getDatabase());
    }, []);

    const members = db?.members ?? [];
    const activeMembers = members.filter((item) => item.status === "active").length;
    const pendingRequests = db?.membershipRequests.filter((item) => item.status === "pending").length ?? 0;
    const upcomingClasses = db?.classes.filter((item) => item.active).length ?? 0;
    const bookings = db?.bookings.filter((item) => item.status === "confirmed").length ?? 0;
    const present = db?.attendance.filter((item) => item.status === "present").length ?? 0;

    const recentMembers = members.slice(0, 5);

    return (
        <div className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-500">
                        Admin overview
                    </p>
                    <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Dashboard<span className="text-blue-500">.</span></h1>
                    <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>
                        Here&apos;s what&apos;s happening at your fitness club.
                    </p>
                </div>
                <Link href="/admin/reports" className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 sm:self-auto">
                    View reports <ArrowRight size={15} />
                </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Total Members" value={members.length} detail={`${activeMembers} active members`} icon={Users} color="#4385FF" />
                <MetricCard title="Pending Requests" value={pendingRequests} detail="Awaiting your review" icon={CreditCard} color="#A78BFA" />
                <MetricCard title="Class Bookings" value={bookings} detail="Confirmed bookings" icon={CalendarCheck} color="#22C5D9" />
                <MetricCard title="Active Classes" value={upcomingClasses} detail={`${present} attendance records present`} icon={Dumbbell} color="#F59E0B" />
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                <section className="rounded-2xl border p-5 sm:p-6"
                    style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base font-extrabold">Weekly gym activity</h2>
                            <p className="mt-1 text-xs" style={{ color: "var(--admin-muted)" }}>Member activity overview</p>
                        </div>
                        <span className="rounded-lg px-3 py-2 text-[10px] font-bold text-blue-500" style={{ background: "var(--admin-soft)" }}>LAST 7 DAYS</span>
                    </div>
                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={weeklyData}>
                                <defs>
                                    <linearGradient id="memberGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3977F6" stopOpacity={0.35} />
                                        <stop offset="100%" stopColor="#3977F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid stroke="var(--admin-border)" strokeDasharray="4 4" vertical={false} />
                                <XAxis dataKey="day" stroke="var(--admin-muted)" tickLine={false} axisLine={false} fontSize={11} />
                                <YAxis stroke="var(--admin-muted)" tickLine={false} axisLine={false} fontSize={11} />
                                <Tooltip contentStyle={{ background: "var(--admin-sidebar)", border: "1px solid var(--admin-border)", borderRadius: 12, color: "var(--admin-text)" }} />
                                <Area type="monotone" dataKey="members" stroke="#3977F6" strokeWidth={3} fill="url(#memberGradient)" />
                                <Area type="monotone" dataKey="visits" stroke="#22C5D9" strokeWidth={2} fill="transparent" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 flex gap-5 text-[11px]" style={{ color: "var(--admin-muted)" }}>
                        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-blue-500" /> Members</span>
                        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-cyan-400" /> Visits</span>
                    </div>
                </section>

                <section className="rounded-2xl border p-5 sm:p-6"
                    style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <div className="mb-5">
                        <h2 className="text-base font-extrabold">Attendance snapshot</h2>
                        <p className="mt-1 text-xs" style={{ color: "var(--admin-muted)" }}>Sample weekly visits</p>
                    </div>
                    <div className="h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <CartesianGrid stroke="var(--admin-border)" strokeDasharray="4 4" vertical={false} />
                                <XAxis dataKey="day" stroke="var(--admin-muted)" tickLine={false} axisLine={false} fontSize={11} />
                                <YAxis stroke="var(--admin-muted)" tickLine={false} axisLine={false} fontSize={11} />
                                <Tooltip contentStyle={{ background: "var(--admin-sidebar)", border: "1px solid var(--admin-border)", borderRadius: 12, color: "var(--admin-text)" }} />
                                <Bar dataKey="visits" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
                <section className="overflow-hidden rounded-2xl border"
                    style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <div className="flex items-center justify-between border-b p-5" style={{ borderColor: "var(--admin-border)" }}>
                        <div>
                            <h2 className="text-base font-extrabold">Recently joined members</h2>
                            <p className="mt-1 text-xs" style={{ color: "var(--admin-muted)" }}>Latest member accounts</p>
                        </div>
                        <Link href="/admin/members" className="text-xs font-bold text-blue-500">View all</Link>
                    </div>
                    <div className="divide-y" style={{ borderColor: "var(--admin-border)" }}>
                        {recentMembers.length ? recentMembers.map((member) => (
                            <div key={member.id} className="flex items-center justify-between gap-3 px-5 py-4">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-sm font-black text-blue-500">
                                        {member.name.slice(0, 1).toUpperCase()}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold">{member.name}</p>
                                        <p className="truncate text-[11px]" style={{ color: "var(--admin-muted)" }}>{member.email}</p>
                                    </div>
                                </div>
                                <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${member.status === "active" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>
                                    {member.status}
                                </span>
                            </div>
                        )) : <p className="p-6 text-sm" style={{ color: "var(--admin-muted)" }}>No members found yet.</p>}
                    </div>
                </section>

                <section className="rounded-2xl border p-5"
                    style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <h2 className="text-base font-extrabold">Quick actions</h2>
                    <p className="mt-1 text-xs" style={{ color: "var(--admin-muted)" }}>Manage your club faster</p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                        {[
                            { label: "Members", href: "/admin/members", icon: Users, color: "#3977F6" },
                            { label: "Plans", href: "/admin/plans", icon: Wallet, color: "#8B5CF6" },
                            { label: "Classes", href: "/admin/classes", icon: Dumbbell, color: "#22C5D9" },
                            { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck, color: "#F59E0B" },
                        ].map((item) => (
                            <Link key={item.label} href={item.href} className="rounded-xl border p-4 transition hover:-translate-y-1"
                                style={{ background: "var(--admin-soft)", borderColor: "var(--admin-border)" }}>
                                <item.icon size={21} style={{ color: item.color }} />
                                <p className="mt-3 text-xs font-bold">{item.label}</p>
                                <ArrowUpRight size={14} className="mt-2" style={{ color: "var(--admin-muted)" }} />
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
