
"use client";

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { AdminThemeProvider } from "@/context/admin/AdminThemeProvider";
import { Suspense } from "react";

function AdminShellContent({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen" style={{ background: "var(--admin-bg)", color: "var(--admin-text)" }}>
            <Suspense
                fallback={<div className="w-[270px] min-h-screen" />}
            >
                <AdminSidebar
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />
            </Suspense>
            <div className="min-h-screen lg:pl-[278px]">
                <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
                <main className="mx-auto w-full max-w-[1800px] p-4 sm:p-6 xl:p-8">
                    {children}
                </main>
                <footer className="px-6 pb-6 pt-2 text-center text-[11px]" style={{ color: "var(--admin-muted)" }}>
                    © 2026 GYMFIT Fitness Club · Admin Control Center
                </footer>
            </div>
        </div>
    );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
    return (
        <AdminThemeProvider>
            <AdminShellContent>{children}</AdminShellContent>
        </AdminThemeProvider>
    );
}
