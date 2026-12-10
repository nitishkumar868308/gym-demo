
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
    Menu,
    X,
    Dumbbell,
    ArrowUpRight,
    UserRound,
} from "lucide-react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import AuthModal from "@/components/website/auth/AuthModal";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Membership", href: "/membership" },
    { label: "Trainers", href: "/trainers" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);

    const openLogin = () => {
        setMenuOpen(false);
        setAuthOpen(true);
    };

    useEffect(() => {
    const handleOpenAuth = () => setAuthOpen(true);

    window.addEventListener("gym-open-auth", handleOpenAuth);

    return () => {
        window.removeEventListener("gym-open-auth", handleOpenAuth);
    };
}, []);

    return (
        <>
            <header className="gym-navbar">
                <div className="gym-container gym-nav-inner">
                    <Link
                        href="/"
                        className="gym-logo"
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="gym-logo-icon">
                            <Dumbbell size={23} strokeWidth={2.5} />
                        </span>
                        <span>
                            GYMFIT<span className="gym-logo-dot">.</span>
                            <small>FITNESS CLUB</small>
                        </span>
                    </Link>

                    <nav className={`gym-nav-links ${menuOpen ? "is-open" : ""}`}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={pathname === link.href ? "active" : ""}
                            >
                                {link.label}
                            </Link>
                        ))}

                        <div className="gym-mobile-actions">
                            <button
                                type="button"
                                className="gym-nav-login"
                                onClick={openLogin}
                            >
                                <UserRound size={17} /> Login
                            </button>

                            <Link
                                href="/free-trial"
                                className="gym-button gym-button-primary"
                                onClick={() => setMenuOpen(false)}
                            >
                                Free Trial <ArrowUpRight size={17} />
                            </Link>
                        </div>
                    </nav>

                    <div className="gym-nav-actions">
                        <ThemeToggle />

                        <button
                            type="button"
                            className="gym-nav-login gym-desktop-login"
                            onClick={openLogin}
                        >
                            <UserRound size={16} />
                            Login
                        </button>

                        <Link
                            href="/free-trial"
                            className="gym-button gym-button-primary gym-desktop-cta"
                        >
                            Start Free Trial <ArrowUpRight size={17} />
                        </Link>

                        <button
                            type="button"
                            className="gym-menu-toggle"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((value) => !value)}
                        >
                            {menuOpen ? <X size={25} /> : <Menu size={25} />}
                        </button>
                    </div>
                </div>
            </header>

            <AuthModal
                open={authOpen}
                onClose={() => setAuthOpen(false)}
            />
        </>
    );
}
