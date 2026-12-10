
import type { ReactNode } from "react";
import WebsiteThemeProvider from "@/context/WebsiteThemeProvider";
import WebsiteShell from "@/components/website/layout/WebsiteShell";
import "./website.css";

export default function WebsiteLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <WebsiteThemeProvider>
            <WebsiteShell>{children}</WebsiteShell>
        </WebsiteThemeProvider>
    );
}
