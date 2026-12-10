
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    ChevronDown,
    Dumbbell,
    HelpCircle,
    Search,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import "./faqs.css";

const categories = [
    "All Questions",
    "Membership",
    "Training",
    "Classes",
    "Account",
    "Payments",
];

const questions = [
    {
        category: "Membership",
        question: "What membership plans does GYMFIT offer?",
        answer:
            "GYMFIT offers different membership durations such as monthly, quarterly, half-yearly and yearly plans. Visit our Membership page to see the currently available plans and their features.",
    },
    {
        category: "Membership",
        question: "Can I change my membership plan?",
        answer:
            "You can submit a membership enquiry or contact the gym team to discuss a plan change. Your membership status and any changes will depend on the gym's approval process.",
    },
    {
        category: "Membership",
        question: "How can I renew my membership?",
        answer:
            "Sign in to your member account and check your membership details. The member portal can be used to submit a renewal request when that feature is enabled.",
    },
    {
        category: "Membership",
        question: "Can I visit before buying a membership?",
        answer:
            "Yes. Use the Free Trial page to submit a preferred date and time for your first visit.",
    },
    {
        category: "Training",
        question: "I am a beginner. Can I join GYMFIT?",
        answer:
            "Absolutely. You can start with a beginner-friendly routine and gradually build your strength, stamina and confidence. Share your experience level with the team before starting.",
    },
    {
        category: "Training",
        question: "Do you offer personal training?",
        answer:
            "Personal training options can be discussed with the trainer team. Visit the Trainers page to explore trainer profiles and specializations.",
    },
    {
        category: "Training",
        question: "Can I work on weight loss and muscle building together?",
        answer:
            "Your training routine can be planned around your individual goals. A suitable combination of strength training, conditioning, recovery and nutrition guidance may be discussed with a qualified professional.",
    },
    {
        category: "Classes",
        question: "What types of fitness programs are available?",
        answer:
            "Programs may include strength training, cardio, personal training, weight loss, muscle building, cross training, yoga, flexibility and functional training. Check the Programs page for the current list.",
    },
    {
        category: "Classes",
        question: "How can I book a fitness class?",
        answer:
            "Once the member portal class booking feature is available, sign in to your account and select an available class. Booking availability depends on the class schedule and capacity.",
    },
    {
        category: "Classes",
        question: "Can I see trainer details before choosing a program?",
        answer:
            "Yes. Visit the Trainers page to review available trainer profiles, experience and specializations.",
    },
    {
        category: "Account",
        question: "How do I create a GYMFIT account?",
        answer:
            "Click Login in the website header and select the Sign Up tab. Enter your name, email, phone number and password to create a demo member account.",
    },
    {
        category: "Account",
        question: "I forgot my password. What should I do?",
        answer:
            "The current project is a frontend demo and does not yet include a real password reset service. Contact the gym administrator for assistance with your demo account.",
    },
    {
        category: "Account",
        question: "Can I update my personal details?",
        answer:
            "The member profile section is intended for managing personal information. Sign in to your member account to access the available profile features.",
    },
    {
        category: "Payments",
        question: "Can I pay for membership online?",
        answer:
            "Online payment processing is not enabled in this frontend demo. Membership prices are displayed for demonstration, and no actual payment is collected.",
    },
    {
        category: "Payments",
        question: "Are membership prices and offers fixed?",
        answer:
            "Membership plan prices and offers may be updated by the gym administrator. The Membership page displays the plans currently configured in the demo.",
    },
];

export default function FAQsPage() {
    const [activeCategory, setActiveCategory] = useState("All Questions");
    const [search, setSearch] = useState("");
    const [openQuestion, setOpenQuestion] = useState<number | null>(0);

    const filteredQuestions = useMemo(() => {
        const term = search.trim().toLowerCase();

        return questions.filter((item) => {
            const categoryMatch =
                activeCategory === "All Questions" ||
                item.category === activeCategory;

            const searchMatch =
                !term ||
                item.question.toLowerCase().includes(term) ||
                item.answer.toLowerCase().includes(term) ||
                item.category.toLowerCase().includes(term);

            return categoryMatch && searchMatch;
        });
    }, [activeCategory, search]);

    return (
        <main className="gym-faq-page">
            <section className="faq-hero">
                <div className="gym-container faq-hero-inner">
                    <motion.div
                        className="faq-hero-content"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="faq-eyebrow">
                            <span className="gym-live-dot" />
                            WE'RE HERE TO HELP
                        </span>

                        <h1>
                            GOT
                            <br />
                            <span>QUESTIONS?</span>
                            <br />
                            WE HAVE ANSWERS.
                        </h1>

                        <p>
                            Find helpful information about memberships,
                            training, classes and your GYMFIT account.
                        </p>

                        <a href="#faq-list" className="gym-button gym-button-primary">
                            Explore FAQs <ArrowUpRight size={18} />
                        </a>
                    </motion.div>

                    <motion.div
                        className="faq-hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <div className="faq-hero-art">
                            <div className="faq-art-ring faq-art-ring-one" />
                            <div className="faq-art-ring faq-art-ring-two" />
                            <div className="faq-art-icon">
                                <HelpCircle size={110} strokeWidth={1.2} />
                            </div>
                            <span className="faq-art-label">YOUR QUESTIONS MATTER</span>
                            <span className="faq-art-spark faq-art-spark-one">✳</span>
                            <span className="faq-art-spark faq-art-spark-two">✦</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="faq-search-section" id="faq-list">
                <div className="gym-container">
                    <div className="faq-section-heading">
                        <span className="faq-eyebrow">HELP CENTRE</span>
                        <h2>
                            FIND WHAT
                            <br />
                            <span>YOU NEED.</span>
                        </h2>
                        <p>
                            Search a question or browse by category to find
                            the information you are looking for.
                        </p>
                    </div>

                    <div className="faq-search-box">
                        <Search size={20} />
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setOpenQuestion(null);
                            }}
                            placeholder="Search memberships, training, classes..."
                            aria-label="Search frequently asked questions"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div className="faq-category-list">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={activeCategory === category ? "active" : ""}
                                onClick={() => {
                                    setActiveCategory(category);
                                    setOpenQuestion(null);
                                }}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="faq-results-heading">
                        <span>
                            {filteredQuestions.length} QUESTIONS
                        </span>
                        <span>{activeCategory}</span>
                    </div>

                    <div className="faq-question-list">
                        {filteredQuestions.length > 0 ? (
                            filteredQuestions.map((item, index) => {
                                const isOpen = openQuestion === index;

                                return (
                                    <motion.div
                                        className={`faq-question-item ${isOpen ? "is-open" : ""}`}
                                        key={item.question}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.2) }}
                                    >
                                        <button
                                            type="button"
                                            className="faq-question-trigger"
                                            onClick={() =>
                                                setOpenQuestion(isOpen ? null : index)
                                            }
                                            aria-expanded={isOpen}
                                        >
                                            <span className="faq-question-number">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span className="faq-question-text">
                                                <small>{item.category}</small>
                                                <strong>{item.question}</strong>
                                            </span>
                                            <span className="faq-question-chevron">
                                                <ChevronDown size={19} />
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div className="faq-answer">
                                                <p>{item.answer}</p>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })
                        ) : (
                            <div className="faq-empty">
                                <Search size={28} />
                                <h3>No matching questions found</h3>
                                <p>
                                    Try another search term or select a
                                    different category.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setActiveCategory("All Questions");
                                    }}
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="faq-help-section">
                <div className="gym-container faq-help-grid">
                    <div>
                        <span className="faq-eyebrow">STILL NEED HELP?</span>
                        <h2>
                            LET'S TALK
                            <br />
                            <span>ABOUT IT.</span>
                        </h2>
                        <p>
                            Can't find the answer you need? Send us your
                            question and the GYMFIT team can help.
                        </p>
                        <Link href="/contact" className="gym-button gym-button-primary">
                            Contact Us <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="faq-help-card">
                        <span><Dumbbell size={26} /></span>
                        <Sparkles size={24} className="faq-help-sparkle" />
                        <strong>YOUR FITNESS JOURNEY</strong>
                        <p>
                            Every great journey starts with a question.
                            We're here to help you take the next step.
                        </p>
                        <Link href="/free-trial">
                            Book a Free Trial <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="faq-trust-strip">
                <div className="gym-container">
                    <ShieldCheck size={22} />
                    <span>Clear information. Better decisions. Stronger beginnings.</span>
                </div>
            </section>
        </main>
    );
}
