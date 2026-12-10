
"use client";

import Link from "next/link";
import {
    ArrowUpRight,
    ArrowRight,
    CalendarDays,
    Clock3,
    Flame,
    HeartPulse,
    Dumbbell,
    Target,
    Trophy,
    TrendingUp,
    Activity,
    CheckCircle2,
    ChevronRight,
    Play,
    Zap,
    Star,
} from "lucide-react";

const stats = [
    {
        label: "Workout Sessions",
        value: "24",
        change: "+12%",
        note: "Compared to last month",
        icon: Dumbbell,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        label: "Calories Burned",
        value: "8,450",
        change: "+8.4%",
        note: "This month's progress",
        icon: Flame,
        color: "text-orange-500",
        bg: "bg-orange-500/10",
    },
    {
        label: "Attendance",
        value: "92%",
        change: "+5.2%",
        note: "Your consistency score",
        icon: Target,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
    },
    {
        label: "Active Days",
        value: "18",
        change: "+3 days",
        note: "Keep your streak alive",
        icon: Activity,
        color: "text-violet-500",
        bg: "bg-violet-500/10",
    },
];

const weeklyActivity = [
    { day: "Mon", value: 75 },
    { day: "Tue", value: 48 },
    { day: "Wed", value: 92 },
    { day: "Thu", value: 60 },
    { day: "Fri", value: 82 },
    { day: "Sat", value: 100 },
    { day: "Sun", value: 35 },
];

const classes = [
    {
        name: "Strength & Conditioning",
        trainer: "James Wilson",
        time: "Today · 06:30 PM",
        duration: "45 min",
        type: "STRENGTH",
        color: "bg-blue-500/10 text-blue-500",
        initials: "JW",
    },
    {
        name: "HIIT Fat Burn",
        trainer: "Sarah Johnson",
        time: "Tomorrow · 07:00 AM",
        duration: "40 min",
        type: "CARDIO",
        color: "bg-orange-500/10 text-orange-500",
        initials: "SJ",
    },
    {
        name: "Yoga & Flexibility",
        trainer: "Emily Carter",
        time: "Tomorrow · 06:00 PM",
        duration: "50 min",
        type: "YOGA",
        color: "bg-violet-500/10 text-violet-500",
        initials: "EC",
    },
];

const quickActions = [
    { label: "Book a Class", description: "Find your next session", href: "/member/classes", icon: CalendarDays, color: "bg-blue-500" },
    { label: "My Workouts", description: "Continue your routine", href: "/member/workouts", icon: Dumbbell, color: "bg-violet-500" },
    { label: "Membership", description: "View your plan details", href: "/member/membership", icon: CreditCardIcon, color: "bg-emerald-500" },
    { label: "My Attendance", description: "Track your consistency", href: "/member/attendance", icon: TrendingUp, color: "bg-orange-500" },
];

function CreditCardIcon(props: React.ComponentProps<"svg">) {
    return <HeartPulse {...props} />;
}

function SectionTitle({
    title,
    subtitle,
    action,
}: {
    title: string;
    subtitle: string;
    action?: { label: string; href: string };
}) {
    return (
        <div className="mb-5 flex items-end justify-between gap-3">
            <div>
                <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">{title}</h2>
                <p className="mt-1 text-xs sm:text-sm" style={{ color: "var(--member-muted)" }}>
                    {subtitle}
                </p>
            </div>
            {action && (
                <Link
                    href={action.href}
                    className="flex shrink-0 items-center gap-1 text-xs font-bold text-blue-500 hover:text-violet-500"
                >
                    {action.label} <ArrowUpRight size={15} />
                </Link>
            )}
        </div>
    );
}

export default function MemberDashboardPage() {
    return (
        <div className="space-y-8">
            {/* Welcome */}
            <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-r from-[#243FBB] via-[#4967FF] to-[#7546D8] p-6 text-white shadow-2xl shadow-blue-900/20 sm:p-8 lg:p-10">
                <div className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border-[35px] border-white/10" />
                <div className="absolute -bottom-32 right-1/4 -z-10 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                        <Zap size={13} fill="currentColor" />
                        Your fitness journey continues
                    </div>

                    <p className="text-sm font-medium text-white/75">Welcome back,</p>
                    <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                        Alex Morgan<span className="text-cyan-200">.</span>
                    </h1>
                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:text-base">
                        Every rep counts. You are making progress, so stay consistent and
                        keep pushing towards your strongest self.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                            href="/member/workouts"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
                        >
                            <Play size={15} fill="currentColor" /> Continue Workout
                        </Link>
                        <Link
                            href="/member/classes"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/20"
                        >
                            Explore Classes <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-0 right-8 hidden h-[90%] w-[250px] items-end justify-center lg:flex">
                    <div className="mb-7 flex h-44 w-44 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/10">
                            <Dumbbell size={76} strokeWidth={1.3} className="text-white/90" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Membership status */}
            <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
                <div
                    className="rounded-3xl border p-5 sm:p-6"
                    style={{
                        background: "var(--member-card)",
                        borderColor: "var(--member-border)",
                    }}
                >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold" style={{ color: "var(--member-muted)" }}>
                                CURRENT MEMBERSHIP
                            </p>
                            <h2 className="mt-1 text-xl font-extrabold">Premium Fitness</h2>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-500">
                            <CheckCircle2 size={13} /> Active
                        </span>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                        <div>
                            <p className="text-[11px]" style={{ color: "var(--member-muted)" }}>Plan duration</p>
                            <p className="mt-1 text-lg font-extrabold">12 Months</p>
                        </div>
                        <div>
                            <p className="text-[11px]" style={{ color: "var(--member-muted)" }}>Start date</p>
                            <p className="mt-1 text-lg font-extrabold">01 Jan 2026</p>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <p className="text-[11px]" style={{ color: "var(--member-muted)" }}>Expires on</p>
                            <p className="mt-1 text-lg font-extrabold">31 Dec 2026</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <div className="mb-2 flex justify-between text-xs">
                            <span style={{ color: "var(--member-muted)" }}>Membership progress</span>
                            <span className="font-bold text-blue-500">94% remaining</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--member-card-soft)" }}>
                            <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                        </div>
                    </div>

                    <Link
                        href="/member/membership"
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-blue-500 hover:text-violet-500"
                    >
                        View membership details <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#182A4C] to-[#263D78] p-6 text-white">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-400/20 blur-2xl" />
                    <div className="relative">
                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                                <Trophy size={22} className="text-amber-300" />
                            </div>
                            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[10px] font-bold text-emerald-300">
                                ON TRACK
                            </span>
                        </div>
                        <p className="mt-5 text-sm text-white/60">Your current streak</p>
                        <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-5xl font-black">08</span>
                            <span className="text-sm font-semibold text-white/70">Days</span>
                        </div>
                        <p className="mt-2 text-xs leading-5 text-white/60">
                            You are building a great habit. Keep your momentum going!
                        </p>
                        <div className="mt-5 flex gap-2">
                            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                                <div key={`${day}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold ${index < 5 ? "bg-blue-400 text-white" : "bg-white/10 text-white/50"}`}>
                                        {index < 5 ? <CheckCircle2 size={14} /> : day}
                                    </span>
                                    <span className="text-[9px] text-white/50">{day}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.label}
                            className="rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            style={{
                                background: "var(--member-card)",
                                borderColor: "var(--member-border)",
                            }}
                        >
                            <div className="flex items-center justify-between">
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}>
                                    <Icon size={21} />
                                </div>
                                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                                    <TrendingUp size={13} /> {stat.change}
                                </span>
                            </div>
                            <p className="mt-5 text-2xl font-black tracking-tight">{stat.value}</p>
                            <p className="mt-1 text-xs font-bold">{stat.label}</p>
                            <p className="mt-1 text-[10px]" style={{ color: "var(--member-muted)" }}>{stat.note}</p>
                        </div>
                    );
                })}
            </section>

            {/* Activity and quick actions */}
            <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
                <div
                    className="rounded-3xl border p-5 sm:p-6"
                    style={{
                        background: "var(--member-card)",
                        borderColor: "var(--member-border)",
                    }}
                >
                    <SectionTitle
                        title="Weekly Activity"
                        subtitle="Your workout activity over the last 7 days"
                        action={{ label: "View attendance", href: "/member/attendance" }}
                    />

                    <div className="mb-5 flex flex-wrap items-end gap-2">
                        <span className="text-3xl font-black">12.5</span>
                        <span className="pb-1 text-xs" style={{ color: "var(--member-muted)" }}>hours this week</span>
                        <span className="mb-1 ml-auto rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-500">
                            +16.8% vs last week
                        </span>
                    </div>

                    <div className="flex h-48 items-end justify-between gap-2 border-b pb-2 sm:gap-4" style={{ borderColor: "var(--member-border)" }}>
                        {weeklyActivity.map((item) => (
                            <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                                <div className="flex h-full w-full items-end justify-center">
                                    <div
                                        className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-blue-600 to-violet-400 transition-all hover:brightness-125"
                                        style={{ height: `${item.value}%` }}
                                        title={`${item.value}% activity`}
                                    />
                                </div>
                                <span className="text-[10px] font-semibold" style={{ color: "var(--member-muted)" }}>{item.day}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-[10px]" style={{ color: "var(--member-muted)" }}>
                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                        Workout intensity
                    </div>
                </div>

                <div
                    className="rounded-3xl border p-5 sm:p-6"
                    style={{
                        background: "var(--member-card)",
                        borderColor: "var(--member-border)",
                    }}
                >
                    <SectionTitle title="Quick Actions" subtitle="Everything you need, one click away" />
                    <div className="space-y-3">
                        {quickActions.map((action) => {
                            const Icon = action.icon;
                            return (
                                <Link
                                    key={action.label}
                                    href={action.href}
                                    className="group flex items-center gap-3 rounded-2xl border p-3 transition hover:border-blue-500/40 hover:bg-blue-500/5"
                                    style={{ borderColor: "var(--member-border)" }}
                                >
                                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${action.color}`}>
                                        <Icon size={20} />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-xs font-extrabold">{action.label}</span>
                                        <span className="mt-1 block text-[10px]" style={{ color: "var(--member-muted)" }}>
                                            {action.description}
                                        </span>
                                    </span>
                                    <ChevronRight size={17} className="opacity-40 transition group-hover:translate-x-1 group-hover:text-blue-500 group-hover:opacity-100" />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Upcoming classes */}
            <section>
                <SectionTitle
                    title="Upcoming Classes"
                    subtitle="Stay active with your scheduled training sessions"
                    action={{ label: "Explore all classes", href: "/member/classes" }}
                />

                <div className="grid gap-4 lg:grid-cols-3">
                    {classes.map((item) => (
                        <div
                            key={item.name}
                            className="rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-xl"
                            style={{
                                background: "var(--member-card)",
                                borderColor: "var(--member-border)",
                            }}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className={`rounded-full px-3 py-1.5 text-[9px] font-extrabold tracking-wider ${item.color}`}>
                                    {item.type}
                                </span>
                                <span className="flex items-center gap-1 text-[10px]" style={{ color: "var(--member-muted)" }}>
                                    <Clock3 size={13} /> {item.duration}
                                </span>
                            </div>
                            <h3 className="mt-4 text-base font-extrabold">{item.name}</h3>
                            <div className="mt-4 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-[10px] font-black text-white">
                                    {item.initials}
                                </div>
                                <div>
                                    <p className="text-xs font-bold">{item.trainer}</p>
                                    <p className="mt-0.5 text-[10px]" style={{ color: "var(--member-muted)" }}>Your trainer</p>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--member-border)" }}>
                                <span className="flex items-center gap-1.5 text-[10px]" style={{ color: "var(--member-muted)" }}>
                                    <CalendarDays size={14} /> {item.time}
                                </span>
                                <Link href="/member/bookings" className="text-[10px] font-extrabold text-blue-500 hover:text-violet-500">
                                    Details <ArrowUpRight size={13} className="inline" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Motivation */}
            <section className="flex flex-col gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                style={{
                    background: "var(--member-card)",
                    borderColor: "var(--member-border)",
                }}
            >
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
                        <Star size={23} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-sm font-extrabold">Small steps. Big results.</p>
                        <p className="mt-1 text-xs" style={{ color: "var(--member-muted)" }}>
                            Your consistency today builds your strength tomorrow.
                        </p>
                    </div>
                </div>
                <Link
                    href="/member/workouts"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-extrabold text-white transition hover:bg-violet-600"
                >
                    View my workout plan <ArrowRight size={15} />
                </Link>
            </section>
        </div>
    );
}
