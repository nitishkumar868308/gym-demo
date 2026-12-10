
"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2,
    Clock3, CreditCard, Dumbbell, Edit3, Flame, HeartPulse,
    Mail, MapPin, Phone, Search, ShieldCheck, Star, Target,
    UserRound, UsersRound, X, Bell, Download, RefreshCw,
    Activity, Award, ChevronRight, CircleHelp, ClipboardList,
    Settings, TrendingUp, Wallet, Zap, CalendarCheck,
} from "lucide-react";

import type {
    GymDatabase, Member, MembershipPlan, FitnessClass,
    Trainer, MembershipRequest, ClassBooking, Notification,
} from "@/data/types";
import { getDatabase, saveDatabase } from "@/lib/storage/database";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { useMemberTheme } from "@/context/member/MemberThemeProvider";

type Session = { userId: string; role: "admin" | "member"; loginAt: string };

const cardStyle = {
    background: "var(--member-card)",
    borderColor: "var(--member-border)",
};

const mutedStyle = { color: "var(--member-muted)" };

const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value || 0);

const dateText = (value: string | null | undefined) => {
    if (!value) return "Not available";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
    });
};

const daysLeft = (value: string | null | undefined) => {
    if (!value) return 0;
    const expiry = new Date(value).getTime();
    if (Number.isNaN(expiry)) return 0;
    return Math.max(0, Math.ceil((expiry - Date.now()) / 86400000));
};

function PageHeading({
    eyebrow, title, description, action,
}: {
    eyebrow: string;
    title: string;
    description: string;
    action?: ReactNode;
}) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-500">
                    {eyebrow}
                </p>
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6" style={mutedStyle}>
                    {description}
                </p>
            </div>
            {action}
        </div>
    );
}

function Panel({
    children, className = "",
}: { children: ReactNode; className?: string }) {
    return (
        <section className={`rounded-2xl border p-5 sm:p-6 ${className}`} style={cardStyle}>
            {children}
        </section>
    );
}

function StatCard({
    label, value, detail, icon: Icon, tone = "blue",
}: {
    label: string; value: string; detail: string;
    icon: typeof Activity; tone?: string;
}) {
    const tones: Record<string, string> = {
        blue: "bg-blue-500/10 text-blue-500",
        violet: "bg-violet-500/10 text-violet-500",
        green: "bg-emerald-500/10 text-emerald-500",
        orange: "bg-orange-500/10 text-orange-500",
        rose: "bg-rose-500/10 text-rose-500",
    };
    return (
        <Panel>
            <div className="flex items-center justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone] || tones.blue}`}>
                    <Icon size={20} />
                </span>
            </div>
            <p className="mt-5 text-2xl font-black">{value}</p>
            <p className="mt-1 text-xs font-bold">{label}</p>
            <p className="mt-1 text-[10px]" style={mutedStyle}>{detail}</p>
        </Panel>
    );
}

function StatusPill({ status }: { status: string }) {
    const normalized = status.toLowerCase();
    const style =
        normalized === "active" || normalized === "approved" ||
            normalized === "confirmed" || normalized === "present"
            ? "bg-emerald-500/10 text-emerald-500"
            : normalized === "pending"
                ? "bg-amber-500/10 text-amber-500"
                : normalized === "rejected" || normalized === "expired" ||
                    normalized === "cancelled" || normalized === "absent"
                    ? "bg-rose-500/10 text-rose-500"
                    : "bg-slate-500/10 text-slate-500";

    return (
        <span className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-extrabold capitalize ${style}`}>
            {status}
        </span>
    );
}

function EmptyState({
    title, description, href, action,
}: { title: string; description: string; href?: string; action?: string }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-14 text-center"
            style={{ borderColor: "var(--member-border)" }}>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                <ClipboardList size={25} />
            </span>
            <h3 className="mt-4 text-base font-extrabold">{title}</h3>
            <p className="mt-2 max-w-sm text-xs leading-5" style={mutedStyle}>{description}</p>
            {href && (
                <Link href={href} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-600">
                    {action || "Explore"} <ArrowRight size={14} />
                </Link>
            )}
        </div>
    );
}

function PrimaryButton({
    children, onClick, type = "button", disabled = false,
}: {
    children: ReactNode; onClick?: () => void;
    type?: "button" | "submit"; disabled?: boolean;
}) {
    return (
        <button type={type} onClick={onClick} disabled={disabled}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-extrabold text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-50">
            {children}
        </button>
    );
}

export default function MemberPages() {
    const pathname = usePathname();
    const router = useRouter();
    const { theme } = useMemberTheme();

    const [database, setDatabase] = useState<GymDatabase | null>(null);
    const [member, setMember] = useState<Member | null>(null);
    const [search, setSearch] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        try {
            const sessionText = localStorage.getItem(STORAGE_KEYS.session);
            const session = sessionText ? JSON.parse(sessionText) as Session : null;
            const db = getDatabase();

            setDatabase(db);

            if (session?.role === "member") {
                const current = db.members.find((item) => item.id === session.userId);
                if (current) setMember(current);
            }
        } catch {
            toast.error("Unable to load your member information.");
        }
    }, []);

    const refresh = () => {
        const db = getDatabase();
        setDatabase(db);

        const sessionText = localStorage.getItem(STORAGE_KEYS.session);
        const session = sessionText ? JSON.parse(sessionText) as Session : null;
        if (session?.role === "member") {
            setMember(db.members.find((item) => item.id === session.userId) || null);
        }
    };

    const commit = (next: GymDatabase) => {
        saveDatabase(next);
        setDatabase(next);
        const current = next.members.find((item) => item.id === member?.id) || null;
        setMember(current);
    };

    const plans = database?.membershipPlans?.filter((item) => item.active) || [];
    const currentPlan = plans.find((plan) => plan.id === member?.planId);
    const trainers = database?.trainers?.filter((item) => item.active) || [];
    const classes = database?.classes?.filter((item) => item.active) || [];
    const bookings = database?.bookings?.filter((item) => item.memberId === member?.id) || [];
    const requests = database?.membershipRequests?.filter((item) => item.memberId === member?.id) || [];
    const notifications = database?.notifications?.filter((item) => item.userId === member?.id) || [];
    const attendance = database?.attendance?.filter((item) => item.memberId === member?.id) || [];

    const page = pathname.replace(/\/$/, "").split("/").pop() || "member";

    const requestMembership = (plan: MembershipPlan, type: "new" | "renewal") => {
        if (!database || !member) {
            toast.error("Member account information is unavailable.");
            return;
        }
        const alreadyPending = requests.some((request) =>
            request.status === "pending" && request.planId === plan.id
        );
        if (alreadyPending) {
            toast.error("You already have a pending request for this plan.");
            return;
        }

        const request: MembershipRequest = {
            id: `request-${Date.now()}`,
            memberId: member.id,
            planId: plan.id,
            type,
            status: "pending",
            requestedAt: new Date().toISOString(),
        };

        commit({
            ...database,
            membershipRequests: [request, ...database.membershipRequests],
            activityLogs: [
                {
                    id: `activity-${Date.now()}`,
                    action: "Membership request",
                    description: `${member.name} requested ${type} membership: ${plan.name}`,
                    createdAt: new Date().toISOString(),
                    userId: member.id,
                },
                ...database.activityLogs,
            ],
        });
        toast.success("Membership request submitted to the gym.");
    };

    const bookClass = (fitnessClass: FitnessClass) => {
        if (!database || !member) return;
        if (member.status !== "active") {
            toast.error("An active membership is required to book classes.");
            return;
        }
        if (bookings.some((booking) => booking.classId === fitnessClass.id && booking.status !== "cancelled")) {
            toast.error("You have already booked this class.");
            return;
        }
        const confirmedCount = database.bookings.filter(
            (booking) => booking.classId === fitnessClass.id &&
                (booking.status === "confirmed" || booking.status === "pending")
        ).length;
        if (confirmedCount >= fitnessClass.capacity) {
            toast.error("This class is full.");
            return;
        }

        const booking: ClassBooking = {
            id: `booking-${Date.now()}`,
            memberId: member.id,
            classId: fitnessClass.id,
            status: "confirmed",
            bookedAt: new Date().toISOString(),
        };
        commit({ ...database, bookings: [booking, ...database.bookings] });
        toast.success("Class booked successfully.");
    };

    const cancelBooking = (bookingId: string) => {
        if (!database) return;
        commit({
            ...database,
            bookings: database.bookings.map((booking) =>
                booking.id === bookingId ? { ...booking, status: "cancelled" } : booking
            ),
        });
        toast.success("Booking cancelled.");
    };

    const markNotificationRead = (notificationId: string) => {
        if (!database) return;
        commit({
            ...database,
            notifications: database.notifications.map((notification) =>
                notification.id === notificationId ? { ...notification, read: true } : notification
            ),
        });
    };

    const markAllRead = () => {
        if (!database || !member) return;
        commit({
            ...database,
            notifications: database.notifications.map((notification) =>
                notification.userId === member.id ? { ...notification, read: true } : notification
            ),
        });
        toast.success("All notifications marked as read.");
    };

    const updateProfile = (values: Pick<Member, "name" | "email" | "phone">) => {
        if (!database || !member) return;
        const duplicate = database.members.some((item) =>
            item.id !== member.id &&
            (item.email.toLowerCase() === values.email.toLowerCase() || item.phone === values.phone)
        );
        if (duplicate) {
            toast.error("Email or phone number is already used by another account.");
            return;
        }
        commit({
            ...database,
            members: database.members.map((item) =>
                item.id === member.id ? { ...item, ...values } : item
            ),
        });
        toast.success("Profile updated successfully.");
    };

    const filteredClasses = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return classes;
        return classes.filter((item) =>
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );
    }, [classes, search]);

    if (!database) {
        return (
            <div className="flex min-h-[55vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
                    <p className="mt-4 text-sm font-semibold" style={mutedStyle}>Loading your member portal...</p>
                </div>
            </div>
        );
    }

    if (!member) {
        return (
            <div className="mx-auto flex min-h-[55vh] max-w-lg flex-col items-center justify-center text-center">
                <ShieldCheck size={42} className="text-blue-500" />
                <h1 className="mt-4 text-2xl font-black">Member account not found</h1>
                <p className="mt-2 text-sm" style={mutedStyle}>
                    Please sign in with your member account to access this area.
                </p>
                <Link href="/" className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white">
                    Back to website
                </Link>
            </div>
        );
    }

    // PROFILE
    if (page === "profile") {
        return (
            <>
                <PageHeading eyebrow="Account" title="My Profile" description="Manage your personal information and keep your member details up to date." />
                <div className="grid gap-6 xl:grid-cols-[0.8fr_1.5fr]">
                    <Panel>
                        <div className="flex flex-col items-center text-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 to-violet-600 text-3xl font-black text-white">
                                {member.name.slice(0, 1).toUpperCase()}
                            </div>
                            <h2 className="mt-4 text-xl font-extrabold">{member.name}</h2>
                            <p className="mt-1 text-xs" style={mutedStyle}>GYMFIT Member</p>
                            <div className="mt-4"><StatusPill status={member.status} /></div>
                            <div className="mt-6 w-full space-y-3 border-t pt-5 text-left" style={{ borderColor: "var(--member-border)" }}>
                                <div className="flex items-center gap-3 text-xs"><Mail size={16} className="text-blue-500" />{member.email}</div>
                                <div className="flex items-center gap-3 text-xs"><Phone size={16} className="text-blue-500" />{member.phone}</div>
                                <div className="flex items-center gap-3 text-xs"><CalendarDays size={16} className="text-blue-500" />Joined {dateText(member.joinedAt)}</div>
                            </div>
                        </div>
                    </Panel>

                    <Panel>
                        <h2 className="text-lg font-extrabold">Personal Information</h2>
                        <p className="mt-1 text-xs" style={mutedStyle}>Edit your name and contact information.</p>
                        <Formik
                            enableReinitialize
                            initialValues={{ name: member.name, email: member.email, phone: member.phone }}
                            validationSchema={Yup.object({
                                name: Yup.string().min(2).required("Name is required"),
                                email: Yup.string().email("Enter a valid email").required("Email is required"),
                                phone: Yup.string().min(8, "Enter a valid phone number").required("Phone is required"),
                            })}
                            onSubmit={(values) => updateProfile(values)}
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="mt-6 space-y-5">
                                    {([
                                        ["name", "Full name", "Enter your full name"],
                                        ["email", "Email address", "Enter your email"],
                                        ["phone", "Phone number", "Enter your phone number"],
                                    ] as const).map(([name, label, placeholder]) => (
                                        <label key={name} className="block">
                                            <span className="mb-2 block text-xs font-bold">{label}</span>
                                            <Field name={name} placeholder={placeholder}
                                                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-blue-500"
                                                style={{ background: "var(--member-card-soft)", borderColor: "var(--member-border)", color: "var(--member-text)" }} />
                                            {errors[name] && touched[name] && <span className="mt-1 block text-[11px] text-rose-500">{errors[name]}</span>}
                                        </label>
                                    ))}
                                    <PrimaryButton type="submit" disabled={isSubmitting}><Check size={16} /> Save Changes</PrimaryButton>
                                </Form>
                            )}
                        </Formik>
                    </Panel>
                </div>
            </>
        );
    }

    // MEMBERSHIP DETAILS
    if (page === "membership") {
        return (
            <>
                <PageHeading eyebrow="My Fitness" title="My Membership" description="View your current membership, validity, benefits and renewal requests."
                    action={<Link href="/member/renew" className="rounded-xl bg-blue-600 px-4 py-3 text-xs font-extrabold text-white">Renew Membership <ArrowRight size={14} className="ml-1 inline" /></Link>} />
                {currentPlan ? (
                    <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                        <Panel className="overflow-hidden">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-500">Current plan</p>
                                    <h2 className="mt-2 text-3xl font-black">{currentPlan.name}</h2>
                                    <p className="mt-2 text-sm" style={mutedStyle}>{currentPlan.description}</p>
                                </div>
                                <StatusPill status={member.status} />
                            </div>
                            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3">
                                <div><p className="text-xs" style={mutedStyle}>Plan price</p><p className="mt-1 text-xl font-black">{money(currentPlan.price)}</p></div>
                                <div><p className="text-xs" style={mutedStyle}>Duration</p><p className="mt-1 text-xl font-black">{currentPlan.duration} days</p></div>
                                <div><p className="text-xs" style={mutedStyle}>Days remaining</p><p className="mt-1 text-xl font-black text-blue-500">{daysLeft(member.expiryDate)}</p></div>
                                <div><p className="text-xs" style={mutedStyle}>Start date</p><p className="mt-1 text-sm font-bold">{dateText(member.startDate)}</p></div>
                                <div><p className="text-xs" style={mutedStyle}>Expiry date</p><p className="mt-1 text-sm font-bold">{dateText(member.expiryDate)}</p></div>
                            </div>
                            <div className="mt-8">
                                <div className="mb-2 flex justify-between text-xs"><span style={mutedStyle}>Membership validity</span><b>{Math.round((daysLeft(member.expiryDate) / Math.max(currentPlan.duration, 1)) * 100)}% remaining</b></div>
                                <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--member-card-soft)" }}>
                                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500" style={{ width: `${Math.min(100, (daysLeft(member.expiryDate) / Math.max(currentPlan.duration, 1)) * 100)}%` }} />
                                </div>
                            </div>
                            <div className="mt-7 border-t pt-6" style={{ borderColor: "var(--member-border)" }}>
                                <h3 className="text-sm font-extrabold">Plan benefits</h3>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                    {currentPlan.features.map((feature) => <div key={feature} className="flex items-center gap-2 text-xs"><CheckCircle2 size={15} className="shrink-0 text-emerald-500" />{feature}</div>)}
                                </div>
                            </div>
                        </Panel>
                        <div className="space-y-5">
                            <Panel>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500"><CreditCard size={21} /></div>
                                <h3 className="mt-4 text-base font-extrabold">Need a renewal?</h3>
                                <p className="mt-2 text-xs leading-5" style={mutedStyle}>Send a renewal request to the gym team. Your membership will be updated after admin approval.</p>
                                <Link href="/member/renew" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-blue-500">Renew now <ArrowRight size={15} /></Link>
                            </Panel>
                            <Panel>
                                <h3 className="text-sm font-extrabold">Membership requests</h3>
                                <div className="mt-4 space-y-3">
                                    {requests.length ? requests.slice(0, 4).map((request) => {
                                        const plan = database.membershipPlans.find((item) => item.id === request.planId);
                                        return <div key={request.id} className="flex items-center justify-between gap-3 border-b pb-3 last:border-0" style={{ borderColor: "var(--member-border)" }}>
                                            <div><p className="text-xs font-bold">{plan?.name || "Membership plan"}</p><p className="mt-1 text-[10px]" style={mutedStyle}>{dateText(request.requestedAt)}</p></div>
                                            <StatusPill status={request.status} />
                                        </div>;
                                    }) : <p className="text-xs" style={mutedStyle}>No membership requests yet.</p>}
                                </div>
                            </Panel>
                        </div>
                    </div>
                ) : (
                    <EmptyState title="No active membership plan" description="Choose a membership plan and submit a request to get started." href="/member/plans" action="Explore plans" />
                )}
            </>
        );
    }

    // PLANS
    if (page === "plans") {
        return (
            <>
                <PageHeading eyebrow="Membership" title="Choose Your Plan" description="Find the membership that fits your fitness goals and routine." />
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {plans.map((plan) => {
                        const isCurrent = plan.id === member.planId;
                        const pending = requests.some((request) => request.planId === plan.id && request.status === "pending");
                        return (
                            <Panel key={plan.id} className={`relative flex flex-col ${plan.popular ? "border-blue-500 ring-1 ring-blue-500/30" : ""}`}>
                                {plan.popular && <span className="absolute -top-3 left-5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-white">Most Popular</span>}
                                <p className="mt-2 text-xs font-bold text-blue-500">{plan.duration} days access</p>
                                <h2 className="mt-2 text-2xl font-black">{plan.name}</h2>
                                <p className="mt-2 min-h-10 text-xs leading-5" style={mutedStyle}>{plan.description}</p>
                                <p className="mt-6 text-3xl font-black">{money(plan.price)}<span className="ml-1 text-xs font-medium" style={mutedStyle}>/ plan</span></p>
                                <div className="my-6 h-px" style={{ background: "var(--member-border)" }} />
                                <p className="text-xs font-extrabold">What's included</p>
                                <div className="mt-4 flex-1 space-y-3">
                                    {plan.features.map((feature) => <div key={feature} className="flex items-start gap-2 text-xs"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />{feature}</div>)}
                                </div>
                                <button disabled={isCurrent || pending} onClick={() => requestMembership(plan, member.planId ? "renewal" : "new")}
                                    className={`mt-7 w-full rounded-xl px-4 py-3 text-xs font-extrabold transition ${isCurrent ? "bg-emerald-500/10 text-emerald-500" : pending ? "bg-amber-500/10 text-amber-500" : "bg-blue-600 text-white hover:bg-violet-600"}`}>
                                    {isCurrent ? "Current Plan" : pending ? "Request Pending" : member.planId ? "Request Plan Change" : "Request Membership"}
                                </button>
                            </Panel>
                        );
                    })}
                </div>
                {!plans.length && <EmptyState title="No plans available" description="The gym has not published any active membership plans yet." />}
            </>
        );
    }

    // JOIN / RENEW
    if (page === "join" || page === "renew") {
        return (
            <>
                <PageHeading eyebrow="Membership Request" title={page === "renew" ? "Renew Your Membership" : "Join GYMFIT"} description="Select a plan and send your request to the gym administration for approval." />
                {plans.length ? (
                    <Panel className="max-w-3xl">
                        <Formik
                            initialValues={{ planId: currentPlan?.id || plans[0].id, note: "" }}
                            validationSchema={Yup.object({ planId: Yup.string().required("Please select a plan"), note: Yup.string().max(300) })}
                            onSubmit={(values) => {
                                const selected = plans.find((item) => item.id === values.planId);
                                if (selected) requestMembership(selected, page === "renew" ? "renewal" : "new");
                            }}
                        >
                            {({ values, setFieldValue, isSubmitting }) => (
                                <Form className="space-y-6">
                                    <div>
                                        <h2 className="text-lg font-extrabold">Select membership plan</h2>
                                        <p className="mt-1 text-xs" style={mutedStyle}>Choose the plan you want to request.</p>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {plans.map((plan) => (
                                            <button type="button" key={plan.id} onClick={() => setFieldValue("planId", plan.id)}
                                                className={`rounded-2xl border p-4 text-left transition ${values.planId === plan.id ? "border-blue-500 bg-blue-500/10 ring-1 ring-blue-500" : ""}`}
                                                style={{ borderColor: values.planId === plan.id ? "#4967FF" : "var(--member-border)", background: values.planId === plan.id ? undefined : "var(--member-card-soft)" }}>
                                                <div className="flex items-center justify-between"><span className="text-sm font-extrabold">{plan.name}</span>{values.planId === plan.id && <CheckCircle2 size={17} className="text-blue-500" />}</div>
                                                <p className="mt-2 text-xl font-black">{money(plan.price)}</p>
                                                <p className="mt-1 text-[10px]" style={mutedStyle}>{plan.duration} days</p>
                                            </button>
                                        ))}
                                    </div>
                                    <label className="block">
                                        <span className="mb-2 block text-xs font-bold">Note for gym (optional)</span>
                                        <Field as="textarea" name="note" rows={4} placeholder="Any message for the gym team..."
                                            className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                                            style={{ background: "var(--member-card-soft)", borderColor: "var(--member-border)", color: "var(--member-text)" }} />
                                    </label>
                                    <PrimaryButton type="submit" disabled={isSubmitting || saving}><ArrowRight size={15} /> Submit Request</PrimaryButton>
                                </Form>
                            )}
                        </Formik>
                        <p className="mt-5 text-[10px] leading-5" style={mutedStyle}>This is a demo request. No online payment is collected. Your request will appear in the admin Membership Requests section.</p>
                    </Panel>
                ) : <EmptyState title="No plans available" description="Please check again later or contact the gym." href="/contact" action="Contact gym" />}
            </>
        );
    }

    // CLASSES
    if (page === "classes") {
        return (
            <>
                <PageHeading eyebrow="My Fitness" title="Explore Classes" description="Discover group training sessions and book a place in your favourite class." />
                <div className="mb-5 flex items-center gap-3 rounded-xl border px-4 py-3" style={{ ...cardStyle }}>
                    <Search size={17} style={mutedStyle} />
                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search classes..."
                        className="w-full bg-transparent text-sm outline-none" />
                </div>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filteredClasses.map((item) => {
                        const trainer = trainers.find((person) => person.id === item.trainerId);
                        const booked = bookings.some((booking) => booking.classId === item.id && booking.status !== "cancelled");
                        const filled = database.bookings.filter((booking) => booking.classId === item.id && booking.status !== "cancelled").length;
                        return (
                            <Panel key={item.id} className="flex flex-col">
                                <div className="flex items-center justify-between"><span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-[9px] font-extrabold text-blue-500">FITNESS CLASS</span><span className="text-[10px]" style={mutedStyle}>{item.duration} min</span></div>
                                <h2 className="mt-4 text-lg font-extrabold">{item.name}</h2>
                                <p className="mt-2 min-h-10 text-xs leading-5" style={mutedStyle}>{item.description}</p>
                                <div className="mt-5 space-y-3">
                                    <div className="flex items-center gap-2 text-xs"><CalendarDays size={15} className="text-blue-500" />{dateText(item.date)} · {item.time}</div>
                                    <div className="flex items-center gap-2 text-xs"><UsersRound size={15} className="text-blue-500" />{trainer?.name || "Trainer to be announced"}</div>
                                    <div className="flex items-center gap-2 text-xs"><Target size={15} className="text-blue-500" />{Math.max(0, item.capacity - filled)} seats available</div>
                                </div>
                                <button disabled={booked || filled >= item.capacity} onClick={() => bookClass(item)}
                                    className={`mt-6 w-full rounded-xl px-4 py-3 text-xs font-extrabold ${booked ? "bg-emerald-500/10 text-emerald-500" : filled >= item.capacity ? "bg-slate-500/10 text-slate-500" : "bg-blue-600 text-white hover:bg-violet-600"}`}>
                                    {booked ? "Already Booked" : filled >= item.capacity ? "Class Full" : "Book This Class"}
                                </button>
                            </Panel>
                        );
                    })}
                </div>
                {!filteredClasses.length && <EmptyState title="No classes found" description="Try another search or check back later for new classes." />}
            </>
        );
    }

    // BOOKINGS
    if (page === "bookings") {
        return (
            <>
                <PageHeading eyebrow="My Fitness" title="My Bookings" description="Keep track of your upcoming sessions and booking history." action={<Link href="/member/classes" className="rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white">Explore Classes <ArrowRight size={14} className="ml-1 inline" /></Link>} />
                <div className="grid gap-4 sm:grid-cols-3">
                    <StatCard label="Total Bookings" value={String(bookings.length)} detail="All time" icon={CalendarDays} />
                    <StatCard label="Confirmed" value={String(bookings.filter((item) => item.status === "confirmed").length)} detail="Ready to attend" icon={CheckCircle2} tone="green" />
                    <StatCard label="Cancelled" value={String(bookings.filter((item) => item.status === "cancelled").length)} detail="Cancelled sessions" icon={X} tone="rose" />
                </div>
                <Panel className="mt-6">
                    <h2 className="mb-5 text-base font-extrabold">Booking history</h2>
                    {bookings.length ? (
                        <div className="space-y-3">
                            {bookings.map((booking) => {
                                const item = database.classes.find((fitnessClass) => fitnessClass.id === booking.classId);
                                const trainer = item ? trainers.find((person) => person.id === item.trainerId) : null;
                                return (
                                    <div key={booking.id} className="flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center" style={{ borderColor: "var(--member-border)" }}>
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500"><Dumbbell size={20} /></span>
                                            <div><p className="text-sm font-extrabold">{item?.name || "Class no longer available"}</p><p className="mt-1 text-[10px]" style={mutedStyle}>{trainer?.name || "Trainer"} · {item ? `${dateText(item.date)} · ${item.time}` : dateText(booking.bookedAt)}</p></div>
                                        </div>
                                        <div className="flex items-center gap-3"><StatusPill status={booking.status} />{booking.status !== "cancelled" && <button onClick={() => cancelBooking(booking.id)} className="rounded-lg border border-rose-500/30 px-3 py-2 text-[10px] font-bold text-rose-500 hover:bg-rose-500/10">Cancel</button>}</div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : <EmptyState title="No bookings yet" description="Book your first class and it will appear here." href="/member/classes" action="Browse classes" />}
                </Panel>
            </>
        );
    }

    // TRAINERS
    if (page === "trainers") {
        return (
            <>
                <PageHeading eyebrow="Meet the team" title="Your Trainers" description="Meet the fitness professionals who will guide you through your training journey." />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {trainers.map((trainer) => (
                        <Panel key={trainer.id} className="overflow-hidden p-0">
                            <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-600/20 via-violet-500/20 to-cyan-500/20">
                                {trainer.image ? <img src={trainer.image} alt={trainer.name} className="h-full w-full object-contain" /> : <UserRound size={70} className="text-blue-500/60" />}
                            </div>
                            <div className="p-5">
                                <div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-extrabold">{trainer.name}</h2><p className="mt-1 text-xs text-blue-500">{trainer.specialization}</p></div><span className="rounded-lg bg-amber-500/10 px-2 py-1 text-[10px] font-bold text-amber-500"><Star size={12} className="mr-1 inline" /> Trainer</span></div>
                                <p className="mt-4 text-xs leading-5" style={mutedStyle}>{trainer.bio}</p>
                                <div className="mt-5 flex items-center gap-2 border-t pt-4 text-xs" style={{ borderColor: "var(--member-border)" }}><Award size={16} className="text-blue-500" />{trainer.experience} years experience</div>
                            </div>
                        </Panel>
                    ))}
                </div>
                {!trainers.length && <EmptyState title="Trainer profiles coming soon" description="The gym has not added any active trainer profiles yet." />}
            </>
        );
    }

    // WORKOUT PLANS
    if (page === "workouts") {
        const routines = [
            { day: "MONDAY", title: "Upper Body Strength", focus: "Chest · Back · Shoulders", exercises: [["Bench Press", "3 sets × 12 reps"], ["Lat Pulldown", "3 sets × 12 reps"], ["Shoulder Press", "3 sets × 10 reps"], ["Bicep Curl", "3 sets × 12 reps"]] },
            { day: "WEDNESDAY", title: "Lower Body Power", focus: "Quads · Hamstrings · Glutes", exercises: [["Squats", "4 sets × 10 reps"], ["Leg Press", "3 sets × 12 reps"], ["Lunges", "3 sets × 10 reps"], ["Calf Raises", "3 sets × 15 reps"]] },
            { day: "FRIDAY", title: "Full Body Conditioning", focus: "Strength · Core · Endurance", exercises: [["Deadlift", "3 sets × 8 reps"], ["Push Ups", "3 sets × 15 reps"], ["Plank", "3 sets × 45 sec"], ["Mountain Climbers", "3 sets × 30 sec"]] },
        ];
        return (
            <>
                <PageHeading eyebrow="Training programme" title="My Workout Plans" description="Follow your weekly training structure and stay consistent with your fitness routine." />
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <StatCard label="Training Days" value="3 / week" detail="Your weekly schedule" icon={CalendarCheck} />
                    <StatCard label="Exercises" value="12" detail="Across your routine" icon={Dumbbell} tone="violet" />
                    <StatCard label="Focus" value="Strength" detail="Current programme" icon={Target} tone="green" />
                </div>
                <div className="grid gap-5 lg:grid-cols-3">
                    {routines.map((routine, index) => (
                        <Panel key={routine.day}>
                            <div className="flex items-center justify-between"><span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-[9px] font-extrabold tracking-wider text-blue-500">{routine.day}</span><span className="text-[10px]" style={mutedStyle}>Workout 0{index + 1}</span></div>
                            <h2 className="mt-4 text-lg font-extrabold">{routine.title}</h2>
                            <p className="mt-1 text-[10px]" style={mutedStyle}>{routine.focus}</p>
                            <div className="mt-5 space-y-3">
                                {routine.exercises.map(([name, reps], exerciseIndex) => (
                                    <div key={name} className="flex items-center gap-3 border-b pb-3 last:border-0" style={{ borderColor: "var(--member-border)" }}>
                                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-[10px] font-black text-blue-500">{exerciseIndex + 1}</span>
                                        <div><p className="text-xs font-bold">{name}</p><p className="mt-1 text-[10px]" style={mutedStyle}>{reps}</p></div>
                                    </div>
                                ))}
                            </div>
                        </Panel>
                    ))}
                </div>
                <p className="mt-5 rounded-xl border p-4 text-xs leading-5" style={{ ...cardStyle, ...mutedStyle }}>
                    Demo workout content: These routines are sample guidance only. Follow your trainer's instructions and use appropriate weights and technique.
                </p>
            </>
        );
    }

    // ATTENDANCE
    if (page === "attendance") {
        const present = attendance.filter((item) => item.status === "present").length;
        const absent = attendance.filter((item) => item.status === "absent").length;
        const percentage = attendance.length ? Math.round((present / attendance.length) * 100) : 0;
        return (
            <>
                <PageHeading eyebrow="My Fitness" title="Attendance History" description="Review your gym visits and monitor your consistency over time." />
                <div className="grid gap-4 sm:grid-cols-3">
                    <StatCard label="Total Sessions" value={String(attendance.length)} detail="Recorded visits" icon={CalendarDays} />
                    <StatCard label="Present" value={String(present)} detail="Completed attendance" icon={CheckCircle2} tone="green" />
                    <StatCard label="Attendance Rate" value={`${percentage}%`} detail={`${absent} absences recorded`} icon={TrendingUp} tone="violet" />
                </div>
                <Panel className="mt-6">
                    <h2 className="mb-5 text-base font-extrabold">Attendance records</h2>
                    {attendance.length ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[560px] text-left">
                                <thead><tr className="border-b text-[10px] uppercase tracking-wider" style={{ borderColor: "var(--member-border)", color: "var(--member-muted)" }}><th className="pb-3">Date</th><th className="pb-3">Class</th><th className="pb-3">Status</th></tr></thead>
                                <tbody>{attendance.slice().sort((a, b) => b.date.localeCompare(a.date)).map((item) => {
                                    const fitnessClass = database.classes.find((entry) => entry.id === item.classId);
                                    return <tr key={item.id} className="border-b last:border-0" style={{ borderColor: "var(--member-border)" }}><td className="py-4 text-xs font-semibold">{dateText(item.date)}</td><td className="py-4 text-xs">{fitnessClass?.name || "Gym visit"}</td><td className="py-4"><StatusPill status={item.status} /></td></tr>;
                                })}</tbody>
                            </table>
                        </div>
                    ) : <EmptyState title="No attendance records" description="Your attendance will appear here after the gym records your visits." />}
                </Panel>
            </>
        );
    }

    // NOTIFICATIONS
    if (page === "notifications") {
        const unread = notifications.filter((item) => !item.read).length;
        return (
            <>
                <PageHeading eyebrow="Stay updated" title="Notifications" description="Important membership updates, class information and announcements from your gym."
                    action={<button onClick={markAllRead} className="rounded-xl border px-4 py-3 text-xs font-bold hover:border-blue-500" style={{ borderColor: "var(--member-border)" }}>Mark all as read</button>} />
                <div className="mb-5 flex gap-3">
                    <StatCard label="Total Notifications" value={String(notifications.length)} detail="All updates" icon={Bell} />
                    <StatCard label="Unread" value={String(unread)} detail="Needs your attention" icon={Mail} tone="orange" />
                </div>
                <Panel>
                    {notifications.length ? <div className="space-y-3">
                        {notifications.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((item) => (
                            <div key={item.id} className={`flex gap-3 rounded-xl border p-4 ${item.read ? "opacity-70" : "border-blue-500/30 bg-blue-500/5"}`} style={{ borderColor: item.read ? "var(--member-border)" : undefined }}>
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500"><Bell size={18} /></span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2"><h3 className="text-xs font-extrabold">{item.title}</h3>{!item.read && <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />}</div>
                                    <p className="mt-1 text-xs leading-5" style={mutedStyle}>{item.message}</p>
                                    <p className="mt-2 text-[10px]" style={mutedStyle}>{dateText(item.createdAt)}</p>
                                </div>
                                {!item.read && <button onClick={() => markNotificationRead(item.id)} className="self-center text-[10px] font-bold text-blue-500">Mark read</button>}
                            </div>
                        ))}
                    </div> : <EmptyState title="You're all caught up" description="New gym announcements and updates will appear here." />}
                </Panel>
            </>
        );
    }

    // SETTINGS
    if (page === "settings") {
        return (
            <>
                <PageHeading eyebrow="Preferences" title="Account Settings" description="Manage your portal preferences and account options." />
                <div className="grid gap-5 lg:grid-cols-2">
                    <Panel>
                        <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500"><Settings size={20} /></span><div><h2 className="text-base font-extrabold">Appearance</h2><p className="text-[10px]" style={mutedStyle}>Personalise your member portal</p></div></div>
                        <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border p-4" style={{ borderColor: "var(--member-border)" }}>
                            <div><p className="text-xs font-bold">Colour theme</p><p className="mt-1 text-[10px]" style={mutedStyle}>Choose light or dark appearance</p></div>
                            <span className="rounded-full bg-blue-500/10 px-3 py-2 text-[10px] font-extrabold capitalize text-blue-500">{theme} mode</span>
                        </div>
                        <p className="mt-3 text-[10px]" style={mutedStyle}>Use the sun/moon button in the top navigation to switch themes. Your selection is saved on this device.</p>
                    </Panel>
                    <Panel>
                        <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500"><ShieldCheck size={20} /></span><div><h2 className="text-base font-extrabold">Account Information</h2><p className="text-[10px]" style={mutedStyle}>Your current member account</p></div></div>
                        <div className="mt-6 space-y-4">
                            <div><p className="text-[10px]" style={mutedStyle}>Member name</p><p className="mt-1 text-sm font-bold">{member.name}</p></div>
                            <div><p className="text-[10px]" style={mutedStyle}>Email address</p><p className="mt-1 text-sm font-bold">{member.email}</p></div>
                            <div><p className="text-[10px]" style={mutedStyle}>Membership status</p><div className="mt-2"><StatusPill status={member.status} /></div></div>
                            <Link href="/member/profile" className="inline-flex items-center gap-2 text-xs font-bold text-blue-500">Edit profile <ArrowRight size={14} /></Link>
                        </div>
                    </Panel>
                    <Panel className="lg:col-span-2">
                        <h2 className="text-base font-extrabold">Need help?</h2>
                        <p className="mt-2 text-xs" style={mutedStyle}>For account changes, membership issues or assistance, contact the gym team.</p>
                        <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold hover:border-blue-500" style={{ borderColor: "var(--member-border)" }}><CircleHelp size={16} /> Contact Support</Link>
                    </Panel>
                </div>
            </>
        );
    }

    return (
        <EmptyState title="Page not found" description="The member page you are looking for does not exist." href="/member" action="Go to dashboard" />
    );
}
