
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Dumbbell,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";
import { useAppData } from "@/context/AppDataProvider";

export default function Footer() {
    const { database } = useAppData();
    const content = database?.websiteContent;

    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="gym-footer">
            <div className="gym-container">
                <div className="gym-footer-main">
                    <div className="gym-footer-brand">
                        <Link href="/" className="gym-logo">
                            <span className="gym-logo-icon"><Dumbbell size={23} /></span>
                            <span>GYMFIT<span className="gym-logo-dot">.</span><small>FITNESS CLUB</small></span>
                        </Link>
                        <p>
                            Build strength. Build confidence. Build a better version of
                            yourself. Your fitness journey starts here.
                        </p>
                    </div>

                    <div className="gym-footer-column">
                        <h4>Explore</h4>
                        <Link href="/about">About Us</Link>
                        <Link href="/programs">Our Programs</Link>
                        <Link href="/membership">Membership Plans</Link>
                        <Link href="/trainers">Our Trainers</Link>
                        <Link href="/faqs">FAQs</Link>
                    </div>

                    <div className="gym-footer-column">
                        <h4>Get Started</h4>
                        <Link href="/free-trial">Free Trial</Link>
                        <Link href="/contact">Contact Us</Link>
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event("gym-open-auth"))}
                        >
                            Member Login
                        </button>
                        <Link href="/member/register">Join GYMFIT</Link>
                    </div>

                    <div className="gym-footer-column gym-footer-contact">
                        <h4>Contact</h4>
                        <p><MapPin size={17} /> {content?.address || "Visit our fitness centre"}</p>
                        <p><Phone size={17} /> {content?.contactPhone || "+91 00000 00000"}</p>
                        <p><Mail size={17} /> {content?.contactEmail || "hello@gymfit.com"}</p>
                    </div>
                </div>

                <div className="gym-footer-bottom">
                    <span>© {currentYear ?? 2026} GYMFIT Fitness Club. All rights reserved.</span>
                    <span>Designed for a stronger you <span className="gym-logo-dot">●</span></span>
                </div>
            </div>
        </footer>
    );
}
