
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    Activity,
    ArrowRight,
    ArrowUpRight,
    BicepsFlexed,
    CheckCircle2,
    Clock3,
    Dumbbell,
    Flame,
    HeartPulse,
    MoveUpRight,
    ShieldCheck,
    Sparkles,
    Target,
    Trophy,
    Users,
    Zap,
} from "lucide-react";
import { useAppData } from "@/context/AppDataProvider";
import GymImage from "@/components/shared/GymImage";
import "./programs.css";

type Program = {
    id: string;
    title: string;
    category: string;
    description: string;
    image: string;
    duration: string;
    level: string;
    icon: typeof Dumbbell;
    benefits: string[];
};

type DataRecord = Record<string, unknown>;

const defaultPrograms: Program[] = [
    {
        id: "weight-training",
        title: "Weight Training",
        category: "BUILD YOUR FOUNDATION",
        description:
            "Build strength and confidence through structured resistance training designed to support your fitness journey.",
        image:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=85",
        duration: "45–60 MIN",
        level: "ALL LEVELS",
        icon: Dumbbell,
        benefits: ["Build strength", "Improve muscle tone", "Develop consistency"],
    },
    {
        id: "strength-training",
        title: "Strength Training",
        category: "GET STRONGER",
        description:
            "Focus on progressive strength development with purposeful exercises and structured training sessions.",
        image:
            "https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=1200&q=85",
        duration: "45–60 MIN",
        level: "BEGINNER TO ADVANCED",
        icon: BicepsFlexed,
        benefits: ["Improve overall strength", "Build endurance", "Develop technique"],
    },
    {
        id: "personal-training",
        title: "Personal Training",
        category: "TRAIN WITH PURPOSE",
        description:
            "Get focused guidance with training sessions shaped around your individual goals, experience and routine.",
        image:
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85",
        duration: "45–60 MIN",
        level: "PERSONALISED",
        icon: Users,
        benefits: ["Individual attention", "Goal-focused sessions", "Guided technique"],
    },
    {
        id: "cardio",
        title: "Cardio Training",
        category: "MOVE MORE",
        description:
            "Improve cardiovascular fitness and stamina with energetic sessions that keep you moving.",
        image:
            "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=85",
        duration: "30–45 MIN",
        level: "ALL LEVELS",
        icon: HeartPulse,
        benefits: ["Improve stamina", "Support heart health", "Increase energy"],
    },
    {
        id: "weight-loss",
        title: "Weight Loss",
        category: "MAKE YOUR CHANGE",
        description:
            "Combine movement, strength and consistency with a practical training approach for your fitness goals.",
        image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85",
        duration: "45–60 MIN",
        level: "ALL LEVELS",
        icon: Flame,
        benefits: ["Build active habits", "Improve fitness", "Track your progress"],
    },
    {
        id: "muscle-building",
        title: "Muscle Building",
        category: "BUILD WITH INTENT",
        description:
            "Follow a structured resistance-training approach focused on muscle development and progressive overload.",
        image:
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85",
        duration: "50–70 MIN",
        level: "INTERMEDIATE",
        icon: BicepsFlexed,
        benefits: ["Support muscle growth", "Improve strength", "Build training discipline"],
    },
    {
        id: "cross-training",
        title: "Cross Training",
        category: "CHALLENGE YOURSELF",
        description:
            "Mix different training styles to develop strength, stamina, coordination and all-round fitness.",
        image:
            "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=85",
        duration: "40–50 MIN",
        level: "INTERMEDIATE",
        icon: Activity,
        benefits: ["Full-body movement", "Build conditioning", "Improve coordination"],
    },
    {
        id: "yoga-flexibility",
        title: "Yoga & Flexibility",
        category: "FIND YOUR BALANCE",
        description:
            "Make room for mobility, flexibility and mindful movement as part of a balanced fitness routine.",
        image:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85",
        duration: "40–60 MIN",
        level: "ALL LEVELS",
        icon: Sparkles,
        benefits: ["Improve flexibility", "Support mobility", "Practice mindful movement"],
    },
    {
        id: "functional-training",
        title: "Functional Training",
        category: "MOVE WITH CONFIDENCE",
        description:
            "Practice practical movement patterns that help develop balance, coordination and everyday strength.",
        image:
            "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1200&q=85",
        duration: "40–50 MIN",
        level: "ALL LEVELS",
        icon: Target,
        benefits: ["Improve balance", "Develop coordination", "Build useful strength"],
    },
];

const programHighlights = [
    {
        icon: Target,
        title: "GOAL-FOCUSED",
        description: "Choose training that matches what you want to achieve.",
    },
    {
        icon: Users,
        title: "FOR EVERY LEVEL",
        description: "Find a starting point that fits your current experience.",
    },
    {
        icon: Activity,
        title: "VARIETY THAT WORKS",
        description: "Explore different ways to move, train and improve.",
    },
    {
        icon: Trophy,
        title: "PROGRESS OVER TIME",
        description: "Build a consistent routine and work towards your goals.",
    },
];

function asRecord(value: unknown): DataRecord {
    if (typeof value === "object" && value !== null) {
        return value as DataRecord;
    }
    return {};
}

function getString(
    record: DataRecord,
    keys: string[],
    fallback: string,
): string {
    for (const key of keys) {
        const value = record[key];
        if (typeof value === "string" && value.trim()) return value;
        if (typeof value === "number") return String(value);
    }
    return fallback;
}

function getDynamicClasses(value: unknown): Program[] {
    if (!Array.isArray(value)) return [];

    return value
        .filter((item) => {
            const record = asRecord(item);
            return record.active !== false;
        })
        .map((item, index) => {
            const record = asRecord(item);

            const title = getString(
                record,
                ["name", "title", "className", "programName"],
                `Fitness Class ${index + 1}`,
            );

            return {
                id: getString(record, ["id", "slug"], `class-${index}`),
                title,
                category: getString(
                    record,
                    ["category", "type", "tag"],
                    "GYM CLASS",
                ),
                description: getString(
                    record,
                    ["description", "details", "about"],
                    "Explore this training session and discover a new way to work towards your fitness goals.",
                ),
                image: getString(
                    record,
                    ["image", "imageUrl", "photo", "thumbnail"],
                    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
                ),
                duration: getString(
                    record,
                    ["duration", "durationLabel", "time"],
                    "AS SCHEDULED",
                ),
                level: getString(
                    record,
                    ["level", "difficulty"],
                    "ALL LEVELS",
                ),
                icon: Dumbbell,
                benefits: ["Structured training", "Fitness-focused session", "Build consistency"],
            };
        });
}

export default function ProgramsPage() {
    const { database, loading } = useAppData();

    const dynamicClasses = getDynamicClasses(database?.classes);
    const allPrograms = [...defaultPrograms, ...dynamicClasses];

    return (
        <main className="gym-programs-page">

            {/* HERO */}
            <section className="programs-hero">
                <div className="gym-container programs-hero-grid">
                    <motion.div
                        className="programs-hero-content"
                        initial={{ opacity: 0, x: -55 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="programs-eyebrow">
                            <span className="gym-live-dot" />
                            FIND YOUR WAY TO GET STRONGER
                        </span>

                        <h1>
                            TRAIN
                            <br />
                            <span>YOUR WAY.</span>
                            <br />
                            OWN YOUR
                            <br />
                            STRENGTH.
                        </h1>

                        <p>
                            Different goals. Different training styles.
                            One place to discover what you are capable of.
                            Find the program that moves you forward.
                        </p>

                        <div className="programs-hero-actions">
                            <a
                                href="#all-programs"
                                className="gym-button gym-button-primary"
                            >
                                Explore Programs <ArrowUpRight size={19} />
                            </a>

                            <Link
                                href="/free-trial"
                                className="programs-text-link"
                            >
                                Book a Free Trial <ArrowRight size={18} />
                            </Link>
                        </div>

                        <div className="programs-hero-stats">
                            <div>
                                <strong>09+</strong>
                                <span>TRAINING STYLES</span>
                            </div>
                            <div>
                                <strong>ALL</strong>
                                <span>FITNESS LEVELS</span>
                            </div>
                            <div>
                                <strong>ONE</strong>
                                <span>STRONGER YOU</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="programs-hero-visual"
                        initial={{ opacity: 0, x: 55, scale: 0.94 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                            duration: 1.1,
                            delay: 0.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <GymImage
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=90"
                            alt="Modern gym with professional fitness equipment"
                            className="programs-hero-image"
                            imageClassName="programs-hero-photo"
                            priority
                            sizes="(max-width: 800px) 100vw, 50vw"
                        />

                        <motion.div
                            className="programs-hero-float-card"
                            animate={{ y: [0, -12, 0] }}
                            transition={{
                                duration: 4.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <span><Zap size={21} /></span>
                            <div>
                                <strong>FIND YOUR DRIVE.</strong>
                                <small>MAKE EVERY REP COUNT.</small>
                            </div>
                        </motion.div>

                        <div className="programs-hero-image-label">
                            <span>01</span>
                            <div>
                                <strong>TRAIN WITH PURPOSE</strong>
                                <small>YOUR JOURNEY STARTS HERE</small>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* INTRO STRIP */}
            <section className="programs-intro-strip">
                <div className="gym-container programs-intro-inner">
                    <div>
                        <span className="programs-eyebrow">MORE WAYS TO MOVE</span>
                        <h2>
                            ONE GOAL.
                            <span> MANY WAYS TO GET THERE.</span>
                        </h2>
                    </div>
                    <p>
                        Strength, stamina, mobility or a fresh start.
                        Discover a training style that works with your goals.
                    </p>
                </div>
            </section>

            {/* PROGRAMS GRID */}
            <section className="programs-list-section" id="all-programs">
                <div className="gym-container">
                    <div className="programs-section-heading">
                        <span className="programs-eyebrow">EXPLORE YOUR OPTIONS</span>
                        <h2>
                            FIND YOUR
                            <br />
                            <span>TRAINING STYLE.</span>
                        </h2>
                        <p>
                            Every program has a purpose. Explore the options
                            and choose the one that fits your next step.
                        </p>
                    </div>

                    {loading ? (
                        <div className="programs-loading">
                            <div className="programs-spinner" />
                            <span>Loading programs...</span>
                        </div>
                    ) : (
                        <div className="programs-grid">
                            {allPrograms.map((program, index) => {
                                const Icon = program.icon;

                                return (
                                    <motion.article
                                        className="program-card"
                                        key={program.id}
                                        initial={{ opacity: 0, y: 35 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.12 }}
                                        transition={{
                                            duration: 0.55,
                                            delay: (index % 3) * 0.08,
                                        }}
                                        whileHover={{ y: -8 }}
                                    >
                                        <div className="program-card-image">
                                            <GymImage
                                                src={program.image}
                                                alt={`${program.title} training`}
                                                className="program-card-image-wrapper"
                                                imageClassName="program-card-photo"
                                                sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw"
                                            />

                                            <span className="program-card-number">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="program-card-icon">
                                                <Icon size={21} />
                                            </span>
                                        </div>

                                        <div className="program-card-body">
                                            <span className="program-card-category">
                                                {program.category}
                                            </span>

                                            <h3>{program.title}</h3>

                                            <p className="program-card-description">
                                                {program.description}
                                            </p>

                                            <div className="program-card-meta">
                                                <span>
                                                    <Clock3 size={14} />
                                                    {program.duration}
                                                </span>
                                                <span>
                                                    <Activity size={14} />
                                                    {program.level}
                                                </span>
                                            </div>

                                            <div className="program-card-divider" />

                                            <div className="program-card-benefits">
                                                {program.benefits.slice(0, 3).map((benefit) => (
                                                    <span key={benefit}>
                                                        <CheckCircle2 size={14} />
                                                        {benefit}
                                                    </span>
                                                ))}
                                            </div>

                                            <Link
                                                href={`/free-trial?program=${encodeURIComponent(program.id)}`}
                                                className="program-card-link"
                                            >
                                                Explore This Program
                                                <MoveUpRight size={17} />
                                            </Link>
                                        </div>
                                    </motion.article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* WHY TRAIN WITH US */}
            <section className="programs-benefits-section">
                <div className="gym-container">
                    <div className="programs-section-heading">
                        <span className="programs-eyebrow">YOUR TRAINING. YOUR ADVANTAGE.</span>
                        <h2>
                            BUILT AROUND
                            <br />
                            <span>YOUR PROGRESS.</span>
                        </h2>
                    </div>

                    <div className="programs-benefits-grid">
                        {programHighlights.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.article
                                    className="programs-benefit-card"
                                    key={item.title}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <span className="programs-benefit-icon">
                                        <Icon size={25} />
                                    </span>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* HOW TO START */}
            <section className="programs-start-section">
                <div className="gym-container programs-start-grid">
                    <div className="programs-start-visual">
                        <GymImage
                            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85"
                            alt="Personal training session at the gym"
                            className="programs-start-image"
                            imageClassName="programs-start-photo"
                            sizes="(max-width: 800px) 100vw, 45vw"
                        />
                        <div className="programs-start-image-overlay">
                            <span>START STRONG.</span>
                            <strong>STAY CONSISTENT.</strong>
                        </div>
                    </div>

                    <div className="programs-start-content">
                        <span className="programs-eyebrow">YOUR FIRST STEP</span>
                        <h2>
                            NOT SURE
                            <br />
                            <span>WHERE TO START?</span>
                        </h2>
                        <p>
                            You do not need to have everything figured out.
                            Start with a free trial, explore the gym and
                            find a training style that feels right.
                        </p>

                        <div className="programs-start-points">
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Explore the training environment</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Discover programs that match your goals</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Take your first step at your own pace</span>
                            </div>
                        </div>

                        <div className="programs-start-actions">
                            <Link
                                href="/free-trial"
                                className="gym-button gym-button-primary"
                            >
                                Book Free Trial <ArrowUpRight size={18} />
                            </Link>
                            <Link href="/contact" className="programs-text-link">
                                Talk to Our Team <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="programs-final-cta">
                <div className="gym-container programs-final-inner">
                    <div>
                        <span className="programs-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
                        <h2>
                            FIND YOUR
                            <br />
                            <span>STRENGTH.</span>
                        </h2>
                        <p>
                            Choose your program. Show up for yourself.
                            Make progress one session at a time.
                        </p>
                        <Link
                            href="/membership"
                            className="gym-button gym-button-primary"
                        >
                            View Membership Plans <ArrowUpRight size={19} />
                        </Link>
                    </div>

                    <motion.div
                        className="programs-final-icon"
                        animate={{ rotate: [0, 7, 0, -7, 0] }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Dumbbell size={125} strokeWidth={1} />
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
