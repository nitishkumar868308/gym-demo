
"use client";

import { useState, type ReactNode } from "react";
import MemberSidebar from "./MemberSidebar";
import MemberHeader from "./MemberHeader";
import { MemberThemeProvider } from "@/context/member/MemberThemeProvider";
import { Suspense } from "react";

function MemberShellContent({ children }: { children: ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen" style={{ background: "var(--member-bg)" }}>
            <Suspense
                fallback={<div className="w-[270px] min-h-screen" />}
            >
                <MemberSidebar
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />
            </Suspense>

            <div className="min-h-screen lg:pl-[270px]">
                <MemberHeader onMenuClick={() => setSidebarOpen(true)} />

                <main className="mx-auto min-h-[calc(100vh-82px)] w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-9">
                    {children}
                </main>

                <footer
                    className="border-t px-4 py-5 text-center text-xs sm:px-6 lg:px-9"
                    style={{
                        borderColor: "var(--member-border)",
                        color: "var(--member-muted)",
                    }}
                >
                    © 2026 GYMFIT Member Portal. Keep moving forward.
                </footer>
            </div>
        </div>
    );
}

export default function MemberShell({ children }: { children: ReactNode }) {
    return (
        <MemberThemeProvider>
            <MemberShellContent>{children}</MemberShellContent>
        </MemberThemeProvider>
    );
}
