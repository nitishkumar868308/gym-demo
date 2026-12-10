
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Dumbbell,
    ShieldCheck,
    Sparkles,
    Star,
    Trophy,
    Users,
    Zap,
} from "lucide-react";
import { useAppData } from "@/context/AppDataProvider";
import GymImage from "@/components/shared/GymImage";
import "./membership.css";

type PlanRecord = Record<string, unknown>;

function asRecord(value: unknown): PlanRecord {
    if (typeof value === "object" && value !== null) {
        return value as PlanRecord;
    }
    return {};
}

function firstValue(record: PlanRecord, keys: string[]): unknown {
    for (const key of keys) {
        const value = record[key];
        if (value !== undefined && value !== null && value !== "") {
            return value;
        }
    }
    return undefined;
}

function textValue(value: unknown, fallback = ""): string {
    if (typeof value === "string" || typeof value === "number") {
        return String(value);
    }
    return fallback;
}

function priceValue(value: unknown): string {
    if (typeof value === "number" && Number.isFinite(value)) {
        return new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 0,
        }).format(value);
    }

    if (typeof value === "string" && value.trim()) {
        return value.replace(/^₹\s*/, "");
    }

    return "0";
}

function featureList(value: unknown): string[] {
    if (!Array.isArray(value)) return [];

    return value
        .map((feature) => {
            if (typeof feature === "string") return feature;

            const record = asRecord(feature);
            return textValue(
                firstValue(record, ["name", "title", "label", "text"]),
            );
        })
        .filter(Boolean);
}

function getPlanDetails(value: unknown, index: number) {
    const plan = asRecord(value);

    const name = textValue(
        firstValue(plan, ["name", "title", "planName", "label"]),
        `Membership ${index + 1}`,
    );

    const description = textValue(
        firstValue(plan, ["description", "subtitle", "details"]),
        "Build a stronger, healthier and more confident you.",
    );

    const price = priceValue(
        firstValue(plan, ["price", "amount", "planPrice", "cost"]),
    );

    const duration = textValue(
        firstValue(plan, [
            "durationLabel",
            "duration",
            "period",
            "validity",
            "billingCycle",
        ]),
        "",
    );

    const features = featureList(
        firstValue(plan, ["features", "benefits", "includedFeatures"]),
    );

    const popular = Boolean(
        firstValue(plan, ["popular", "isPopular", "recommended", "featured"]),
    );

    const id = textValue(
        firstValue(plan, ["id", "slug"]),
        `${name}-${index}`,
    );

    return {
        id,
        name,
        description,
        price,
        duration,
        features,
        popular,
    };
}

const benefits = [
    {
        icon: Dumbbell,
        title: "TRAIN YOUR WAY",
        description: "Access structured training options for your fitness goals.",
    },
    {
        icon: Users,
        title: "SUPPORTIVE COMMUNITY",
        description: "Stay motivated with a community that grows stronger together.",
    },
    {
        icon: Trophy,
        title: "FOCUS ON PROGRESS",
        description: "Build consistency and celebrate every milestone.",
    },
    {
        icon: ShieldCheck,
        title: "A PLAN THAT FITS",
        description: "Choose a membership duration that suits your routine.",
    },
];

const faqs = [
    {
        question: "Which membership plan should I choose?",
        answer:
            "Choose a plan based on your fitness goals and the time you want to commit. Monthly is a flexible starting point, while longer durations are useful if you want to build a consistent routine.",
    },
    {
        question: "Can I change my membership plan later?",
        answer:
            "You can contact the gym team to discuss a plan change. Any change will be subject to the gym's membership policy.",
    },
    {
        question: "Can beginners join the gym?",
        answer:
            "Absolutely. Beginners are welcome. Start at your own pace and choose training that matches your current fitness level.",
    },
    {
        question: "How do I request a membership?",
        answer:
            "Select a plan and use the Join This Plan button. You can submit a membership request through the demo member flow.",
    },
    {
        question: "Does this website process online payments?",
        answer:
            "No. This is a demonstration website. Membership selection and requests are for demo purposes only; no real payment is collected.",
    },
];

export default function MembershipPage() {
    const { database, loading } = useAppData();

    const plans = (database?.membershipPlans ?? [])
        .filter((plan) => plan.active !== false)
        .map((plan, index) => getPlanDetails(plan, index));

    return (
        <main className="gym-membership-page">

            {/* HERO */}
            <section className="membership-hero">
                <div className="gym-container membership-hero-grid">
                    <motion.div
                        className="membership-hero-content"
                        initial={{ opacity: 0, x: -55 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9 }}
                    >
                        <span className="membership-eyebrow">
                            <span className="gym-live-dot" />
                            INVEST IN YOUR STRONGER SELF
                        </span>

                        <h1>
                            YOUR GOALS.
                            <br />
                            <span>YOUR PLAN.</span>
                            <br />
                            YOUR POWER.
                        </h1>

                        <p>
                            Choose a membership that fits your lifestyle.
                            Show up, stay consistent and make every workout count.
                        </p>

                        <div className="membership-hero-actions">
                            <a href="#membership-plans" className="gym-button gym-button-primary">
                                Explore Memberships <ArrowDownIcon />
                            </a>
                            <Link href="/free-trial" className="membership-secondary-link">
                                Try Before You Join <ArrowUpRight size={18} />
                            </Link>
                        </div>

                        <div className="membership-hero-trust">
                            <ShieldCheck size={18} />
                            <span>NO SHORTCUTS. JUST CONSISTENT PROGRESS.</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="membership-hero-visual"
                        initial={{ opacity: 0, x: 50, scale: 0.94 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <GymImage
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=90"
                            alt="Premium gym training area"
                            className="membership-hero-image"
                            imageClassName="membership-hero-photo"
                            priority
                            sizes="(max-width: 800px) 100vw, 50vw"
                        />

                        <motion.div
                            className="membership-hero-floating"
                            animate={{ y: [0, -12, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <span><Zap size={20} /></span>
                            <div>
                                <strong>COMMIT TO YOU.</strong>
                                <small>YOUR JOURNEY STARTS NOW.</small>
                            </div>
                        </motion.div>

                        <div className="membership-hero-stamp">
                            <Star size={15} fill="currentColor" />
                            BUILT FOR PROGRESS
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* PLAN INTRO */}
            <section className="membership-intro">
                <div className="gym-container membership-intro-inner">
                    <div>
                        <span className="membership-eyebrow">FIND YOUR FIT</span>
                        <h2>
                            MEMBERSHIP
                            <br />
                            <span>MADE FOR YOU.</span>
                        </h2>
                    </div>
                    <p>
                        Whether you are starting fresh or taking your training
                        to the next level, choose the plan that keeps you moving.
                        Your membership options are managed by our gym team.
                    </p>
                </div>
            </section>

            {/* MEMBERSHIP PLANS */}
            <section className="membership-plans-section" id="membership-plans">
                <div className="gym-container">
                    <div className="membership-section-heading">
                        <span className="membership-eyebrow">CHOOSE YOUR COMMITMENT</span>
                        <h2>
                            PICK YOUR
                            <br />
                            <span>POWER PLAN.</span>
                        </h2>
                        <p>
                            Straightforward membership options. One goal:
                            a stronger version of you.
                        </p>
                    </div>

                    {loading ? (
                        <div className="membership-state">
                            <div className="membership-loader" />
                            <span>Loading membership plans...</span>
                        </div>
                    ) : plans.length === 0 ? (
                        <div className="membership-state membership-empty">
                            <Dumbbell size={38} />
                            <h3>MEMBERSHIP PLANS COMING SOON</h3>
                            <p>
                                Our team is updating the membership options.
                                Please check back shortly.
                            </p>
                            <Link href="/contact" className="gym-button gym-button-primary">
                                Contact Us <ArrowRight size={18} />
                            </Link>
                        </div>
                    ) : (
                        <div className="membership-plan-grid">
                            {plans.map((plan, index) => (
                                <motion.article
                                    className={`membership-plan-card ${plan.popular ? "membership-plan-popular" : ""}`}
                                    key={plan.id}
                                    initial={{ opacity: 0, y: 35 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    whileHover={{ y: -8 }}
                                >
                                    {plan.popular && (
                                        <div className="membership-popular-label">
                                            <Sparkles size={14} />
                                            MOST POPULAR
                                        </div>
                                    )}

                                    <div className="membership-plan-top">
                                        <span className="membership-plan-index">
                                            PLAN 0{index + 1}
                                        </span>
                                        <span className="membership-plan-icon">
                                            {index === 0 ? (
                                                <Clock3 size={21} />
                                            ) : index === 1 ? (
                                                <Zap size={21} />
                                            ) : index === 2 ? (
                                                <Trophy size={21} />
                                            ) : (
                                                <Star size={21} />
                                            )}
                                        </span>
                                    </div>

                                    <h3>{plan.name}</h3>
                                    <p className="membership-plan-description">
                                        {plan.description}
                                    </p>

                                    <div className="membership-price">
                                        <span className="membership-currency">₹</span>
                                        <strong>{plan.price}</strong>
                                    </div>

                                    {plan.duration && (
                                        <div className="membership-duration">
                                            <Clock3 size={14} />
                                            {plan.duration}
                                        </div>
                                    )}

                                    <div className="membership-plan-divider" />

                                    <span className="membership-includes-label">
                                        WHAT'S INCLUDED
                                    </span>

                                    <ul className="membership-feature-list">
                                        {plan.features.length > 0 ? (
                                            plan.features.map((feature, featureIndex) => (
                                                <li key={`${plan.id}-feature-${featureIndex}`}>
                                                    <CheckCircle2 size={17} />
                                                    <span>{feature}</span>
                                                </li>
                                            ))
                                        ) : (
                                            <li>
                                                <CheckCircle2 size={17} />
                                                <span>Membership access as per plan policy</span>
                                            </li>
                                        )}
                                    </ul>

                                    <Link
                                        href={`/free-trial?plan=${encodeURIComponent(plan.id)}`}
                                        className={`membership-plan-button ${plan.popular ? "membership-plan-button-primary" : ""}`}
                                    >
                                        Join This Plan <ArrowUpRight size={18} />
                                    </Link>

                                    <small className="membership-plan-footnote">
                                        Demo membership request. No online payment.
                                    </small>
                                </motion.article>
                            ))}
                        </div>
                    )}

                    <p className="membership-plan-note">
                        <ShieldCheck size={16} />
                        Prices and benefits are displayed as configured by the gym administration.
                    </p>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="membership-benefits-section">
                <div className="gym-container">
                    <div className="membership-section-heading">
                        <span className="membership-eyebrow">MORE THAN ACCESS</span>
                        <h2>
                            YOUR MEMBERSHIP.
                            <br />
                            <span>YOUR ADVANTAGE.</span>
                        </h2>
                    </div>

                    <div className="membership-benefit-grid">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <motion.article
                                    className="membership-benefit-card"
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <span className="membership-benefit-icon">
                                        <Icon size={25} />
                                    </span>
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* MEMBERSHIP JOURNEY */}
            <section className="membership-journey-section">
                <div className="gym-container membership-journey-grid">
                    <div className="membership-journey-content">
                        <span className="membership-eyebrow">GETTING STARTED IS SIMPLE</span>
                        <h2>
                            THREE STEPS.
                            <br />
                            <span>ONE STRONGER YOU.</span>
                        </h2>

                        <div className="membership-journey-steps">
                            <div>
                                <span>01</span>
                                <section>
                                    <h3>CHOOSE YOUR PLAN</h3>
                                    <p>Explore the available membership options and select your fit.</p>
                                </section>
                            </div>
                            <div>
                                <span>02</span>
                                <section>
                                    <h3>SEND YOUR REQUEST</h3>
                                    <p>Submit your membership request through the member portal.</p>
                                </section>
                            </div>
                            <div>
                                <span>03</span>
                                <section>
                                    <h3>START TRAINING</h3>
                                    <p>Once your request is approved, begin your fitness journey.</p>
                                </section>
                            </div>
                        </div>

                        <Link href="/register" className="gym-button gym-button-primary">
                            Create Member Account <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="membership-journey-visual">
                        <GymImage
                            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85"
                            alt="Athlete training with determination"
                            className="membership-journey-image"
                            imageClassName="membership-journey-photo"
                            sizes="(max-width: 800px) 100vw, 45vw"
                        />
                        <div className="membership-journey-overlay">
                            <Dumbbell size={28} />
                            <strong>SHOW UP.</strong>
                            <strong>PUT IN THE WORK.</strong>
                            <span>REPEAT.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="membership-faq-section">
                <div className="gym-container membership-faq-grid">
                    <div className="membership-faq-heading">
                        <span className="membership-eyebrow">NEED TO KNOW MORE?</span>
                        <h2>
                            GOT
                            <br />
                            <span>QUESTIONS?</span>
                        </h2>
                        <p>
                            Here are a few things you may want to know before
                            choosing your membership.
                        </p>
                        <Link href="/contact" className="membership-secondary-link">
                            Ask Our Team <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="membership-faq-list">
                        {faqs.map((faq, index) => (
                            <details className="membership-faq-item" key={faq.question}>
                                <summary>
                                    <span className="membership-faq-number">
                                        0{index + 1}
                                    </span>
                                    <strong>{faq.question}</strong>
                                    <span className="membership-faq-toggle">+</span>
                                </summary>
                                <p>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="membership-final-cta">
                <div className="gym-container membership-final-inner">
                    <div>
                        <span className="membership-eyebrow">THE BEST TIME IS NOW</span>
                        <h2>
                            MAKE YOUR
                            <br />
                            <span>MOVE TODAY.</span>
                        </h2>
                        <p>
                            Your goals deserve more than good intentions.
                            Choose your plan and get started.
                        </p>
                        <Link href="/free-trial" className="gym-button gym-button-primary">
                            Book Your Free Trial <ArrowUpRight size={19} />
                        </Link>
                    </div>

                    <motion.div
                        className="membership-final-symbol"
                        animate={{ rotate: [0, 8, 0, -8, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Dumbbell size={130} strokeWidth={1} />
                    </motion.div>
                </div>
            </section>
        </main>
    );
}

function ArrowDownIcon() {
    return <ArrowRight size={18} />;
}
