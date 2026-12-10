
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Search, Plus, Pencil, Trash2, X, Eye, Check,
    XCircle, Download, Filter, RefreshCw, Save,
    Users, CreditCard, CalendarDays, Dumbbell,
    ClipboardList, Bell, FileText, Settings, UserRound,
} from "lucide-react";
import { getDatabase, saveDatabase } from "@/lib/storage/database";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import type { GymDatabase } from "@/data/types";
import { Suspense } from "react";

type Row = Record<string, unknown>;

type FieldConfig = {
    key: string;
    label: string;
    type?: string;
    options?: string[];
};

const configs: Record<string, {
    title: string;
    subtitle: string;
    key?: keyof GymDatabase;
    fields?: FieldConfig[];
    readOnly?: boolean;
}> = {
    members: {
        title: "Members",
        subtitle: "Manage member accounts, profiles and membership status.",
        key: "members",
        fields: [
            { key: "name", label: "Full name" },
            { key: "email", label: "Email", type: "email" },
            { key: "phone", label: "Phone" },
            { key: "status", label: "Status", type: "select", options: ["active", "pending", "expired", "rejected"] },
        ],
    },
    plans: {
        title: "Membership Plans",
        subtitle: "Create and manage your gym membership packages.",
        key: "membershipPlans",
        fields: [
            { key: "name", label: "Plan name" },
            { key: "duration", label: "Duration (days)", type: "number" },
            { key: "price", label: "Price (₹)", type: "number" },
            { key: "description", label: "Description" },
        ],
    },
    requests: {
        title: "Membership Requests",
        subtitle: "Review new membership and renewal applications.",
        key: "membershipRequests",
        fields: [
            { key: "type", label: "Request type", type: "select", options: ["new", "renewal"] },
            { key: "status", label: "Status", type: "select", options: ["pending", "approved", "rejected"] },
        ],
    },
    trainers: {
        title: "Trainers",
        subtitle: "Manage your fitness coaches and trainer profiles.",
        key: "trainers",
        fields: [
            { key: "name", label: "Trainer name" },
            { key: "specialization", label: "Specialization" },
            { key: "experience", label: "Experience (years)", type: "number" },
            { key: "bio", label: "Biography" },
        ],
    },
    classes: {
        title: "Programs & Classes",
        subtitle: "Manage fitness programs, schedules and class capacity.",
        key: "classes",
        fields: [
            { key: "name", label: "Class name" },
            { key: "description", label: "Description" },
            { key: "date", label: "Date", type: "date" },
            { key: "time", label: "Time", type: "time" },
            { key: "duration", label: "Duration (minutes)", type: "number" },
            { key: "capacity", label: "Capacity", type: "number" },
        ],
    },
    bookings: {
        title: "Class Bookings",
        subtitle: "Review and manage member class reservations.",
        key: "bookings",
        fields: [
            { key: "status", label: "Booking status", type: "select", options: ["confirmed", "cancelled", "pending"] },
        ],
    },
    attendance: {
        title: "Attendance",
        subtitle: "Review attendance records across your fitness club.",
        key: "attendance",
        fields: [
            { key: "date", label: "Attendance date", type: "date" },
            { key: "status", label: "Attendance status", type: "select", options: ["present", "absent"] },
        ],
    },
    testimonials: {
        title: "Testimonials",
        subtitle: "Manage member feedback displayed on your website.",
        key: "testimonials",
        fields: [
            { key: "name", label: "Member name" },
            { key: "role", label: "Member role" },
            { key: "message", label: "Testimonial" },
            { key: "rating", label: "Rating (1–5)", type: "number" },
        ],
    },
    notifications: {
        title: "Notifications",
        subtitle: "Send and manage member-facing announcements.",
        key: "notifications",
        fields: [
            { key: "title", label: "Notification title" },
            { key: "message", label: "Message" },
        ],
    },
    activity: {
        title: "Activity Logs",
        subtitle: "Track important changes made in the demo CRM.",
        key: "activityLogs",
        readOnly: true,
    },
};

const routeTitles: Record<string, string> = {
    reports: "Reports & Analytics",
    content: "Website Content",
    profile: "Admin Profile",
    settings: "Settings",
};

function makeId(prefix: string) {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function labelValue(value: unknown) {
    if (value === null || value === undefined || value === "") return "—";
    if (typeof value === "boolean") return value ? "Yes" : "No";
    return String(value);
}

function Status({ value }: { value: unknown }) {
    const status = String(value ?? "unknown").toLowerCase();
    const good = ["active", "approved", "confirmed", "present", "read"].includes(status);
    const bad = ["rejected", "expired", "cancelled", "absent"].includes(status);

    return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${good ? "bg-emerald-500/10 text-emerald-500" :
                bad ? "bg-rose-500/10 text-rose-500" :
                    "bg-amber-500/10 text-amber-500"
            }`}>
            {status}
        </span>
    );
}

function Modal({
    title,
    onClose,
    children,
}: {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
                style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                <div className="flex items-center justify-between border-b px-5 py-4"
                    style={{ borderColor: "var(--admin-border)" }}>
                    <h2 className="font-extrabold">{title}</h2>
                    <button onClick={onClose} className="rounded-lg p-2 hover:bg-white/10" aria-label="Close modal">
                        <X size={19} />
                    </button>
                </div>
                <div className="max-h-[75vh] overflow-y-auto p-5">{children}</div>
            </div>
        </div>
    );
}

function FieldInput({
    field,
    value,
    error,
    touched,
    setFieldValue,
}: {
    field: FieldConfig;
    value: unknown;
    error?: string;
    touched?: boolean;
    setFieldValue: (key: string, value: unknown) => void;
}) {
    const common = "w-full rounded-xl border px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10";
    const style = {
        background: "var(--admin-soft)",
        color: "var(--admin-text)",
        borderColor: "var(--admin-border)",
    };

    return (
        <div>
            <label className="mb-2 block text-xs font-bold" htmlFor={`field-${field.key}`}>{field.label}</label>
            {field.type === "select" ? (
                <select
                    id={`field-${field.key}`}
                    className={common}
                    style={style}
                    value={String(value ?? "")}
                    onChange={(event) => setFieldValue(field.key, event.target.value)}
                >
                    {(field.options ?? []).map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            ) : field.key === "message" || field.key === "bio" || field.key === "description" ? (
                <textarea
                    id={`field-${field.key}`}
                    rows={3}
                    className={common}
                    style={style}
                    value={String(value ?? "")}
                    onChange={(event) => setFieldValue(field.key, event.target.value)}
                />
            ) : (
                <input
                    id={`field-${field.key}`}
                    type={field.type ?? "text"}
                    className={common}
                    style={style}
                    value={String(value ?? "")}
                    onChange={(event) => setFieldValue(field.key, event.target.value)}
                />
            )}
            {touched && error && <p className="mt-1 text-[11px] text-rose-500">{error}</p>}
        </div>
    );
}

function EntityManager({
    section,
    db,
    setDb,
}: {
    section: string;
    db: GymDatabase;
    setDb: (value: GymDatabase) => void;
}) {
    const config = configs[section];
    const [search, setSearch] = useState("");
    const [modal, setModal] = useState<"add" | "edit" | null>(null);
    const [selected, setSelected] = useState<Row | null>(null);
    const [confirmDelete, setConfirmDelete] = useState<Row | null>(null);
    const [filter, setFilter] = useState("all");

    if (!config?.key) return null;

    const records = (db[config.key] as unknown as Row[]) ?? [];
    const fields = config.fields ?? [];

    const filtered = records.filter((row) => {
        const matchesSearch = Object.values(row).some((value) =>
            String(value ?? "").toLowerCase().includes(search.toLowerCase())
        );
        const status = String(row.status ?? "all").toLowerCase();
        return matchesSearch && (filter === "all" || status === filter);
    });

    const updateRows = (nextRows: Row[]) => {
        const next = { ...db, [config.key!]: nextRows } as GymDatabase;
        saveDatabase(next);
        setDb(next);
    };

    const openEdit = (row: Row) => {
        setSelected(row);
        setModal("edit");
    };

    const openAdd = () => {
        setSelected(null);
        setModal("add");
    };

    const initialValues = Object.fromEntries(
        fields.map((field) => [
            field.key,
            selected?.[field.key] !== undefined
                ? String(selected[field.key])
                : field.type === "select"
                    ? field.options?.[0] ?? ""
                    : "",
        ])
    );

    const validationSchema = Yup.object(
        Object.fromEntries(
            fields.map((field) => [
                field.key,
                field.type === "number"
                    ? Yup.number().typeError("Enter a valid number").required("Required")
                    : Yup.string().required("This field is required"),
            ])
        )
    );

    const submitRecord = (values: Record<string, string>) => {
        const payload: Row = { ...(selected ?? {}) };

        fields.forEach((field) => {
            const value = values[field.key];
            payload[field.key] = field.type === "number" ? Number(value) : value;
        });

        if (section === "members" && !selected) {
            payload.id = makeId("MEM");
            payload.password = "Member@123";
            payload.planId = null;
            payload.startDate = null;
            payload.expiryDate = null;
            payload.joinedAt = new Date().toISOString();
        }

        if (section === "plans" && !selected) {
            payload.id = makeId("PLAN");
            payload.features = [];
            payload.active = true;
            payload.popular = false;
        }

        if (section === "trainers" && !selected) {
            payload.id = makeId("TRN");
            payload.image = "";
            payload.active = true;
        }

        if (section === "classes" && !selected) {
            payload.id = makeId("CLS");
            payload.trainerId = db.trainers[0]?.id ?? "";
            payload.active = true;
        }

        if (section === "testimonials" && !selected) {
            payload.id = makeId("TEST");
            payload.image = "";
            payload.active = true;
        }

        if (section === "notifications" && !selected) {
            payload.id = makeId("NOT");
            payload.userId = "all";
            payload.read = false;
            payload.createdAt = new Date().toISOString();
        }

        if (section === "requests" && selected) {
            const request = selected;
            if (values.status === "approved") {
                const member = db.members.find((item) => item.id === request.memberId);
                const plan = db.membershipPlans.find((item) => item.id === request.planId);

                if (member && plan) {
                    const now = new Date();
                    const expiry = new Date(now);
                    expiry.setDate(expiry.getDate() + plan.duration);

                    const updatedMember = {
                        ...member,
                        planId: plan.id,
                        startDate: now.toISOString(),
                        expiryDate: expiry.toISOString(),
                        status: "active" as const,
                    };

                    const updatedDb = {
                        ...db,
                        members: db.members.map((item) =>
                            item.id === member.id ? updatedMember : item
                        ),
                        membershipRequests: db.membershipRequests.map((item) =>
                            item.id === request.id ? { ...item, status: "approved" as const } : item
                        ),
                        activityLogs: [{
                            id: makeId("LOG"),
                            action: "Membership approved",
                            description: `Membership approved for ${member.name}`,
                            createdAt: new Date().toISOString(),
                            userId: "admin",
                        }, ...db.activityLogs],
                    };

                    saveDatabase(updatedDb);
                    setDb(updatedDb);
                    setModal(null);
                    toast.success("Membership approved and member updated.");
                    return;
                }
            }
        }

        const nextRows = selected
            ? records.map((row) => row.id === selected.id ? payload : row)
            : [payload, ...records];

        updateRows(nextRows);
        setModal(null);
        toast.success(selected ? "Record updated successfully." : "Record added successfully.");
    };

    const deleteRecord = () => {
        if (!confirmDelete) return;
        updateRows(records.filter((row) => row.id !== confirmDelete.id));
        setConfirmDelete(null);
        toast.success("Record deleted.");
    };

    const columns = fields.map((field) => field.key);

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-blue-500">GYMFIT MANAGEMENT</p>
                    <h1 className="text-3xl font-black tracking-tight">{config.title}<span className="text-blue-500">.</span></h1>
                    <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>{config.subtitle}</p>
                </div>
                {!config.readOnly && (
                    <button onClick={openAdd} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white hover:bg-blue-500">
                        <Plus size={16} /> Add new
                    </button>
                )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border p-4" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <p className="text-[10px] font-bold" style={{ color: "var(--admin-muted)" }}>TOTAL RECORDS</p>
                    <p className="mt-2 text-2xl font-black">{records.length}</p>
                </div>
                <div className="rounded-xl border p-4" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <p className="text-[10px] font-bold" style={{ color: "var(--admin-muted)" }}>MATCHING RESULTS</p>
                    <p className="mt-2 text-2xl font-black">{filtered.length}</p>
                </div>
                <div className="col-span-2 rounded-xl border p-4 sm:col-span-1" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <p className="text-[10px] font-bold" style={{ color: "var(--admin-muted)" }}>CURRENT VIEW</p>
                    <p className="mt-2 text-sm font-black capitalize">{section}</p>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between"
                    style={{ borderColor: "var(--admin-border)" }}>
                    <div className="flex items-center gap-2 rounded-xl border px-3 py-2.5 sm:w-72"
                        style={{ background: "var(--admin-soft)", borderColor: "var(--admin-border)" }}>
                        <Search size={16} style={{ color: "var(--admin-muted)" }} />
                        <input value={search} onChange={(event) => setSearch(event.target.value)}
                            placeholder={`Search ${config.title.toLowerCase()}...`}
                            className="w-full bg-transparent text-xs outline-none" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter size={15} style={{ color: "var(--admin-muted)" }} />
                        <select value={filter} onChange={(event) => setFilter(event.target.value)}
                            className="rounded-xl border px-3 py-2.5 text-xs outline-none"
                            style={{ background: "var(--admin-soft)", borderColor: "var(--admin-border)", color: "var(--admin-text)" }}>
                            <option value="all">All statuses</option>
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                            <option value="expired">Expired</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="present">Present</option>
                            <option value="absent">Absent</option>
                        </select>
                        <button onClick={() => { setSearch(""); setFilter("all"); }}
                            className="rounded-xl border p-2.5" style={{ borderColor: "var(--admin-border)" }}
                            aria-label="Reset filters"><RefreshCw size={15} /></button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left">
                        <thead style={{ background: "var(--admin-soft)" }}>
                            <tr>
                                <th className="px-5 py-4 text-[10px] font-extrabold uppercase tracking-wider" style={{ color: "var(--admin-muted)" }}>Record</th>
                                {columns.map((column) => (
                                    <th key={column} className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider" style={{ color: "var(--admin-muted)" }}>
                                        {column.replace(/([A-Z])/g, " $1")}
                                    </th>
                                ))}
                                <th className="px-5 py-4 text-right text-[10px] font-extrabold uppercase tracking-wider" style={{ color: "var(--admin-muted)" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((row, index) => (
                                <tr key={String(row.id ?? index)} className="border-t transition hover:bg-blue-500/[0.035]"
                                    style={{ borderColor: "var(--admin-border)" }}>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-xs font-black text-blue-500">
                                                {String(row.name ?? row.title ?? row.id ?? "#").slice(0, 1).toUpperCase()}
                                            </span>
                                            <div>
                                                <p className="max-w-[170px] truncate text-xs font-bold">{String(row.name ?? row.title ?? row.id ?? "Record")}</p>
                                                <p className="mt-1 max-w-[170px] truncate text-[10px]" style={{ color: "var(--admin-muted)" }}>{String(row.email ?? row.id ?? "")}</p>
                                            </div>
                                        </div>
                                    </td>
                                    {columns.map((column) => (
                                        <td key={column} className="max-w-[220px] px-4 py-4 text-xs">
                                            {column === "status"
                                                ? <Status value={row[column]} />
                                                : <span className="block max-w-[190px] truncate" style={{ color: "var(--admin-muted)" }}>{labelValue(row[column])}</span>}
                                        </td>
                                    ))}
                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-1.5">
                                            <button onClick={() => openEdit(row)} title="Edit"
                                                className="rounded-lg p-2 text-blue-500 hover:bg-blue-500/10"><Pencil size={15} /></button>
                                            {!config.readOnly && (
                                                <button onClick={() => setConfirmDelete(row)} title="Delete"
                                                    className="rounded-lg p-2 text-rose-500 hover:bg-rose-500/10"><Trash2 size={15} /></button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!filtered.length && (
                        <div className="px-6 py-16 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                                <Search size={24} />
                            </div>
                            <h3 className="mt-4 text-sm font-extrabold">No records found</h3>
                            <p className="mt-1 text-xs" style={{ color: "var(--admin-muted)" }}>Try changing your search or filters.</p>
                        </div>
                    )}
                </div>
                <div className="flex items-center justify-between border-t px-5 py-4 text-[11px]"
                    style={{ borderColor: "var(--admin-border)", color: "var(--admin-muted)" }}>
                    <span>Showing {filtered.length} of {records.length} records</span>
                    <span>Local demo data</span>
                </div>
            </div>

            {modal && (
                <Modal title={`${modal === "add" ? "Add" : "Edit"} ${config.title}`} onClose={() => setModal(null)}>
                    <Formik
                        enableReinitialize
                        initialValues={initialValues as Record<string, string>}
                        validationSchema={validationSchema}
                        onSubmit={submitRecord}
                    >
                        {({ values, errors, touched, setFieldValue, isSubmitting }) => (
                            <Form className="space-y-4">
                                {fields.map((field) => (
                                    <FieldInput
                                        key={field.key}
                                        field={field}
                                        value={values[field.key]}
                                        error={errors[field.key] as string | undefined}
                                        touched={touched[field.key] as boolean | undefined}
                                        setFieldValue={setFieldValue}
                                    />
                                ))}
                                <div className="flex justify-end gap-2 border-t pt-4" style={{ borderColor: "var(--admin-border)" }}>
                                    <button type="button" onClick={() => setModal(null)}
                                        className="rounded-xl border px-4 py-3 text-xs font-bold"
                                        style={{ borderColor: "var(--admin-border)" }}>Cancel</button>
                                    <button type="submit" disabled={isSubmitting}
                                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-500">
                                        <Save size={15} /> Save record
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Modal>
            )}

            {confirmDelete && (
                <Modal title="Confirm deletion" onClose={() => setConfirmDelete(null)}>
                    <div className="text-center">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500"><Trash2 size={24} /></span>
                        <h3 className="mt-4 text-lg font-extrabold">Delete this record?</h3>
                        <p className="mt-2 text-xs" style={{ color: "var(--admin-muted)" }}>
                            This action will remove this item from the demo database.
                        </p>
                        <div className="mt-6 flex justify-center gap-3">
                            <button onClick={() => setConfirmDelete(null)} className="rounded-xl border px-5 py-3 text-xs font-bold" style={{ borderColor: "var(--admin-border)" }}>Cancel</button>
                            <button onClick={deleteRecord} className="rounded-xl bg-rose-600 px-5 py-3 text-xs font-bold text-white hover:bg-rose-500">Delete record</button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function AdminPagesContent() {
    const pathname = usePathname();
    const section = pathname.split("/").filter(Boolean)[1] ?? "";
    const [db, setDb] = useState<GymDatabase | null>(null);
    const [admin, setAdmin] = useState({ name: "GYMFIT Administrator", email: "admin@gymfit.com", password: "Admin@123" });
    const [content, setContent] = useState({
        heroTitle: "",
        heroSubtitle: "",
        heroImage: "",
        aboutTitle: "",
        aboutDescription: "",
        contactEmail: "",
        contactPhone: "",
        address: "",
    });

    useEffect(() => {
        const database = getDatabase();
        setDb(database);
        setContent(database.websiteContent);
        const stored = localStorage.getItem(STORAGE_KEYS.admin);
        if (stored) {
            try {
                setAdmin(JSON.parse(stored));
            } catch {
                // Keep the demo profile defaults.
            }
        }
    }, []);

    const saveContent = () => {
        if (!db) return;
        const next = { ...db, websiteContent: content };
        saveDatabase(next);
        setDb(next);
        toast.success("Website content saved.");
    };

    const saveAdmin = () => {
        localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify(admin));
        toast.success("Admin profile updated.");
    };

    if (!db) {
        return <div className="rounded-2xl border p-10 text-center" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>Loading admin workspace...</div>;
    }

    if (configs[section]) {
        return <EntityManager section={section} db={db} setDb={setDb} />;
    }

    if (section === "content") {
        const contentFields: FieldConfig[] = [
            { key: "heroTitle", label: "Homepage hero title" },
            { key: "heroSubtitle", label: "Homepage hero subtitle" },
            { key: "heroImage", label: "Hero image URL" },
            { key: "aboutTitle", label: "About section title" },
            { key: "aboutDescription", label: "About description" },
            { key: "contactEmail", label: "Contact email", type: "email" },
            { key: "contactPhone", label: "Contact phone" },
            { key: "address", label: "Gym address" },
        ];

        return (
            <div className="space-y-6">
                <div>
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-blue-500">WEBSITE MANAGEMENT</p>
                    <h1 className="text-3xl font-black">Website Content<span className="text-blue-500">.</span></h1>
                    <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>Update the content shown on your public website.</p>
                </div>
                <div className="rounded-2xl border p-5 sm:p-7" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <div className="grid gap-5 md:grid-cols-2">
                        {contentFields.map((field) => (
                            <FieldInput key={field.key} field={field} value={content[field.key as keyof typeof content]}
                                setFieldValue={(key, value) => setContent((old) => ({ ...old, [key]: String(value) }))} />
                        ))}
                    </div>
                    <button onClick={saveContent} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white">
                        <Save size={15} /> Save website content
                    </button>
                </div>
            </div>
        );
    }

    if (section === "profile") {
        return (
            <div className="space-y-6">
                <div>
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-blue-500">ACCOUNT MANAGEMENT</p>
                    <h1 className="text-3xl font-black">Admin Profile<span className="text-blue-500">.</span></h1>
                    <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>Manage your administrator account details.</p>
                </div>
                <div className="max-w-2xl rounded-2xl border p-5 sm:p-7" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <div className="mb-6 flex items-center gap-4">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-2xl font-black text-white">A</span>
                        <div><h2 className="font-extrabold">{admin.name}</h2><p className="text-xs" style={{ color: "var(--admin-muted)" }}>Super Administrator</p></div>
                    </div>
                    <div className="space-y-4">
                        {([
                            ["name", "Full name", "text"],
                            ["email", "Email address", "email"],
                            ["password", "Password", "password"],
                        ] as const).map(([key, label, type]) => (
                            <div key={key}>
                                <label className="mb-2 block text-xs font-bold">{label}</label>
                                <input type={type} value={admin[key]} onChange={(event) => setAdmin((old) => ({ ...old, [key]: event.target.value }))}
                                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    style={{ background: "var(--admin-soft)", color: "var(--admin-text)", borderColor: "var(--admin-border)" }} />
                            </div>
                        ))}
                    </div>
                    <button onClick={saveAdmin} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white"><Save size={15} /> Save profile</button>
                </div>
            </div>
        );
    }

    if (section === "settings") {
        return (
            <div className="space-y-6">
                <div>
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-blue-500">PREFERENCES</p>
                    <h1 className="text-3xl font-black">Settings<span className="text-blue-500">.</span></h1>
                    <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>Admin workspace preferences and demo environment information.</p>
                </div>
                <div className="max-w-3xl space-y-4">
                    <div className="rounded-2xl border p-5" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                        <h2 className="font-extrabold">Workspace preferences</h2>
                        <p className="mt-2 text-xs" style={{ color: "var(--admin-muted)" }}>Use the theme switch in the top header to change between Dark and Light mode. Your selection is saved on this device.</p>
                    </div>
                    <div className="rounded-2xl border p-5" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                        <h2 className="font-extrabold">Demo environment</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div><p className="text-[10px]" style={{ color: "var(--admin-muted)" }}>DATA STORAGE</p><p className="mt-1 text-sm font-bold">Browser LocalStorage</p></div>
                            <div><p className="text-[10px]" style={{ color: "var(--admin-muted)" }}>BACKEND</p><p className="mt-1 text-sm font-bold">Not connected</p></div>
                            <div><p className="text-[10px]" style={{ color: "var(--admin-muted)" }}>PAYMENTS</p><p className="mt-1 text-sm font-bold">Demo only</p></div>
                            <div><p className="text-[10px]" style={{ color: "var(--admin-muted)" }}>SYNC</p><p className="mt-1 text-sm font-bold">Shared browser database</p></div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
                        <h2 className="font-extrabold text-amber-500">Demo mode notice</h2>
                        <p className="mt-2 text-xs leading-6" style={{ color: "var(--admin-muted)" }}>This CRM is a frontend demonstration. Data is stored in this browser only. It does not provide secure production authentication, real payment processing, or cloud backups.</p>
                    </div>
                </div>
            </div>
        );
    }

    if (section === "reports") {
        const totalMembers = db.members.length;
        const active = db.members.filter((item) => item.status === "active").length;
        const pending = db.membershipRequests.filter((item) => item.status === "pending").length;
        const confirmed = db.bookings.filter((item) => item.status === "confirmed").length;
        const cards = [
            ["Total members", totalMembers, Users],
            ["Active members", active, UserRound],
            ["Pending requests", pending, ClipboardList],
            ["Confirmed bookings", confirmed, CalendarDays],
        ] as const;

        return (
            <div className="space-y-6">
                <div>
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-blue-500">BUSINESS INTELLIGENCE</p>
                    <h1 className="text-3xl font-black">Reports & Analytics<span className="text-blue-500">.</span></h1>
                    <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>Live summary based on the current demo database.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map(([label, value, Icon]) => (
                        <div key={label} className="rounded-2xl border p-5" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                            <Icon className="text-blue-500" size={22} />
                            <p className="mt-4 text-xs" style={{ color: "var(--admin-muted)" }}>{label}</p>
                            <p className="mt-1 text-3xl font-black">{value}</p>
                        </div>
                    ))}
                </div>
                <div className="rounded-2xl border p-5" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
                    <h2 className="font-extrabold">Membership plan overview</h2>
                    <div className="mt-5 space-y-4">
                        {db.membershipPlans.map((plan) => {
                            const count = db.members.filter((member) => member.planId === plan.id).length;
                            const width = db.members.length ? (count / db.members.length) * 100 : 0;
                            return (
                                <div key={plan.id}>
                                    <div className="mb-2 flex justify-between text-xs"><span className="font-bold">{plan.name}</span><span style={{ color: "var(--admin-muted)" }}>{count} members</span></div>
                                    <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--admin-soft)" }}>
                                        <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500" style={{ width: `${width}%` }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border p-10 text-center" style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}>
            <Settings className="mx-auto text-blue-500" size={32} />
            <h1 className="mt-4 text-xl font-black">{routeTitles[section] ?? "Admin page"}</h1>
            <p className="mt-2 text-sm" style={{ color: "var(--admin-muted)" }}>This section is not available.</p>
            <Link href="/admin" className="mt-5 inline-flex rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white">Back to dashboard</Link>
        </div>
    );
}

export default function AdminPages() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
                </div>
            }
        >
            <AdminPagesContent />
        </Suspense>
    );
}
