
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    Award,
    BadgeCheck,
    BicepsFlexed,
    CheckCircle2,
    Clock3,
    Dumbbell,
    Mail,
    MoveUpRight,
    ShieldCheck,
    Sparkles,
    Star,
    Target,
    Users,
    Zap,
} from "lucide-react";
import { useAppData } from "@/context/AppDataProvider";
import GymImage from "@/components/shared/GymImage";
import "./trainers.css";

type DataRecord = Record<string, unknown>;

type Trainer = {
    id: string;
    name: string;
    role: string;
    specialty: string;
    experience: string;
    image: string;
    bio: string;
    certifications: string[];
    instagram?: string;
    linkedin?: string;
    email?: string;
};

const fallbackTrainers: Trainer[] = [
    {
        id: "alex-morgan",
        name: "Alex Morgan",
        role: "HEAD STRENGTH COACH",
        specialty: "Strength & Conditioning",
        experience: "10+ YEARS",
        image:
            "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1000&q=85",
        bio: "Focused on building strong foundations, improving movement quality and helping members train with purpose.",
        certifications: ["Strength Coaching", "Performance Training"],
    },
    {
        id: "sarah-williams",
        name: "Sarah Williams",
        role: "PERSONAL TRAINER",
        specialty: "Weight Management & Fitness",
        experience: "7+ YEARS",
        image:
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85",
        bio: "Helps members develop sustainable fitness habits through practical, supportive and goal-focused training.",
        certifications: ["Personal Training", "Fitness Coaching"],
    },
    {
        id: "marcus-lee",
        name: "Marcus Lee",
        role: "SENIOR FITNESS COACH",
        specialty: "Muscle Building",
        experience: "8+ YEARS",
        image:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
        bio: "Enjoys helping members understand progressive training and build confidence with resistance exercises.",
        certifications: ["Resistance Training", "Sports Conditioning"],
    },
    {
        id: "olivia-brooks",
        name: "Olivia Brooks",
        role: "YOGA & MOBILITY COACH",
        specialty: "Yoga & Flexibility",
        experience: "6+ YEARS",
        image:
            "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85",
        bio: "Brings mindful movement, flexibility and mobility into a balanced approach to everyday fitness.",
        certifications: ["Yoga Instruction", "Mobility Coaching"],
    },
];

const coachingValues = [
    {
        icon: Target,
        title: "GOAL-FOCUSED COACHING",
        description:
            "Training guidance built around your current level and the progress you want to make.",
    },
    {
        icon: ShieldCheck,
        title: "TECHNIQUE FIRST",
        description:
            "Learn movement fundamentals and develop a more confident training routine.",
    },
    {
        icon: Users,
        title: "SUPPORTIVE APPROACH",
        description:
            "Get encouragement and guidance as you build consistency over time.",
    },
    {
        icon: Zap,
        title: "KEEP MOVING FORWARD",
        description:
            "Stay engaged with purposeful sessions and achievable training milestones.",
    },
];

function asRecord(value: unknown): DataRecord {
    if (typeof value === "object" && value !== null) {
        return value as DataRecord;
    }
    return {};
}

function getText(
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

function getStringList(value: unknown, fallback: string[]): string[] {
    if (Array.isArray(value)) {
        const items = value
            .filter((item): item is string => typeof item === "string")
            .map((item) => item.trim())
            .filter(Boolean);

        if (items.length) return items;
    }

    if (typeof value === "string" && value.trim()) {
        return value
            .split(/[,|]/)
            .map((item) => item.trim())
            .filter(Boolean);
    }

    return fallback;
}

function getTrainerData(value: unknown): Trainer[] {
    if (!Array.isArray(value)) return [];

    return value
        .filter((item) => {
            const record = asRecord(item);
            return record.active !== false;
        })
        .map((item, index) => {
            const record = asRecord(item);

            return {
                id: getText(record, ["id", "slug"], `trainer-${index}`),
                name: getText(record, ["name", "fullName", "trainerName"], `Trainer ${index + 1}`),
                role: getText(
                    record,
                    ["role", "designation", "position"],
                    "FITNESS TRAINER",
                ),
                specialty: getText(
                    record,
                    ["specialty", "specialisation", "specialization", "expertise"],
                    "General Fitness",
                ),
                experience: getText(
                    record,
                    ["experience", "experienceYears", "yearsOfExperience"],
                    "EXPERIENCED COACH",
                ),
                image: getText(
                    record,
                    ["image", "imageUrl", "photo", "avatar", "profileImage"],
                    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85",
                ),
                bio: getText(
                    record,
                    ["bio", "description", "about", "summary"],
                    "Committed to helping members build confidence, improve fitness and work towards their goals.",
                ),
                certifications: getStringList(
                    record.certifications ?? record.qualification ?? record.skills,
                    ["Fitness Coaching"],
                ),
                instagram: getText(record, ["instagram", "instagramUrl"], ""),
                linkedin: getText(record, ["linkedin", "linkedinUrl"], ""),
                email: getText(record, ["email", "contactEmail"], ""),
            };
        });
}

function TrainerCard({ trainer, index }: { trainer: Trainer; index: number }) {
    return (
        <motion.article
            className="trainer-profile-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
            whileHover={{ y: -7 }}
        >
            <div className="trainer-card-photo">
                <GymImage
                    src={trainer.image}
                    alt={`${trainer.name} - ${trainer.role}`}
                    className="trainer-photo-wrapper"
                    imageClassName="trainer-photo"
                    sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />

                <span className="trainer-card-index">
                    {String(index + 1).padStart(2, "0")}
                </span>

                <span className="trainer-card-experience">
                    <Award size={14} />
                    {trainer.experience}
                </span>
            </div>

            <div className="trainer-card-content">
                <span className="trainer-card-role">{trainer.role}</span>
                <h3>{trainer.name}</h3>
                <p className="trainer-card-specialty">{trainer.specialty}</p>
                <p className="trainer-card-bio">{trainer.bio}</p>

                <div className="trainer-certifications">
                    {trainer.certifications.slice(0, 3).map((certification) => (
                        <span key={certification}>
                            <BadgeCheck size={13} />
                            {certification}
                        </span>
                    ))}
                </div>

                <div className="trainer-card-footer">
                    <div className="trainer-social-links">


                        {trainer.email ? (
                            <a
                                href={`mailto:${trainer.email}`}
                                aria-label={`Email ${trainer.name}`}
                            >
                                <Mail size={16} />
                            </a>
                        ) : null}
                    </div>

                    <Link
                        href={`/contact?trainer=${encodeURIComponent(trainer.id)}`}
                        className="trainer-contact-link"
                    >
                        Connect <MoveUpRight size={16} />
                    </Link>
                </div>
            </div>
        </motion.article>
    );
}

export default function TrainersPage() {
    const { database, loading } = useAppData();

    const storedTrainers = getTrainerData(database?.trainers);
    const trainers = Array.isArray(database?.trainers)
        ? storedTrainers
        : fallbackTrainers;

    return (
        <main className="gym-trainers-page">

            {/* HERO */}
            <section className="trainers-hero">
                <div className="gym-container trainers-hero-grid">
                    <motion.div
                        className="trainers-hero-content"
                        initial={{ opacity: 0, x: -55 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="trainers-eyebrow">
                            <span className="gym-live-dot" />
                            MEET YOUR FITNESS TEAM
                        </span>

                        <h1>
                            TRAIN WITH
                            <br />
                            <span>EXPERTS.</span>
                            <br />
                            GROW
                            <br />
                            STRONGER.
                        </h1>

                        <p>
                            Great training is about more than lifting weights.
                            Meet the people who bring knowledge, guidance and
                            motivation to every step of your fitness journey.
                        </p>

                        <div className="trainers-hero-actions">
                            <a
                                href="#our-trainers"
                                className="gym-button gym-button-primary"
                            >
                                Meet the Trainers <ArrowUpRight size={19} />
                            </a>

                            <Link href="/free-trial" className="trainers-text-link">
                                Start Your Journey <ArrowRight size={18} />
                            </Link>
                        </div>

                        <div className="trainers-hero-proof">
                            <div className="trainers-proof-icon">
                                <BadgeCheck size={22} />
                            </div>
                            <div>
                                <strong>GUIDANCE THAT MOVES YOU FORWARD</strong>
                                <span>Support. Knowledge. Consistency.</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="trainers-hero-visual"
                        initial={{ opacity: 0, x: 55, scale: 0.94 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                            duration: 1,
                            delay: 0.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <GymImage
                            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1800&q=90"
                            alt="Fitness coach guiding a gym member"
                            className="trainers-hero-image"
                            imageClassName="trainers-hero-photo"
                            priority
                            sizes="(max-width: 800px) 100vw, 50vw"
                        />

                        <motion.div
                            className="trainers-floating-card"
                            animate={{ y: [0, -12, 0] }}
                            transition={{
                                duration: 4.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <span><Star size={20} fill="currentColor" /></span>
                            <div>
                                <strong>COACHING THAT COUNTS</strong>
                                <small>EVERY SESSION. EVERY STEP.</small>
                            </div>
                        </motion.div>

                        <div className="trainers-hero-caption">
                            <span>YOUR GOALS</span>
                            <strong>OUR SHARED FOCUS.</strong>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* INTRO */}
            <section className="trainers-intro">
                <div className="gym-container trainers-intro-grid">
                    <div>
                        <span className="trainers-eyebrow">MORE THAN A WORKOUT</span>
                        <h2>
                            THE RIGHT
                            <br />
                            <span>GUIDANCE MAKES A DIFFERENCE.</span>
                        </h2>
                    </div>
                    <p>
                        Whether you are new to fitness or ready to take your
                        training further, the right guidance can help you
                        build better habits, improve technique and stay
                        focused on your goals.
                    </p>
                </div>
            </section>

            {/* TRAINER PROFILES */}
            <section className="trainers-list-section" id="our-trainers">
                <div className="gym-container">
                    <div className="trainers-section-heading">
                        <span className="trainers-eyebrow">THE PEOPLE BEHIND YOUR PROGRESS</span>
                        <h2>
                            MEET THE
                            <br />
                            <span>TRAINING TEAM.</span>
                        </h2>
                        <p>
                            Get to know the coaches who help make every
                            training session purposeful and productive.
                        </p>
                    </div>

                    {loading ? (
                        <div className="trainers-loading">
                            <div className="trainers-spinner" />
                            <span>Loading trainers...</span>
                        </div>
                    ) : trainers.length > 0 ? (
                        <div className="trainers-grid">
                            {trainers.map((trainer, index) => (
                                <TrainerCard
                                    key={trainer.id}
                                    trainer={trainer}
                                    index={index}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="trainers-empty">
                            <Users size={35} />
                            <h3>Trainer profiles are coming soon.</h3>
                            <p>Please check back soon to meet our team.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* COACHING APPROACH */}
            <section className="trainers-approach-section">
                <div className="gym-container">
                    <div className="trainers-section-heading">
                        <span className="trainers-eyebrow">HOW WE SUPPORT YOUR JOURNEY</span>
                        <h2>
                            COACHING WITH
                            <br />
                            <span>A CLEAR PURPOSE.</span>
                        </h2>
                    </div>

                    <div className="trainers-approach-grid">
                        {coachingValues.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.article
                                    key={item.title}
                                    className="trainers-approach-card"
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <span className="trainers-approach-icon">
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

            {/* PERSONAL TRAINING CTA */}
            <section className="trainers-personal-section">
                <div className="gym-container trainers-personal-grid">
                    <div className="trainers-personal-visual">
                        <GymImage
                            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85"
                            alt="Personal fitness training in a gym"
                            className="trainers-personal-image"
                            imageClassName="trainers-personal-photo"
                            sizes="(max-width: 800px) 100vw, 45vw"
                        />
                        <div className="trainers-personal-image-label">
                            <span>ONE-TO-ONE</span>
                            <strong>PERSONAL TRAINING</strong>
                        </div>
                    </div>

                    <div className="trainers-personal-content">
                        <span className="trainers-eyebrow">A MORE PERSONAL APPROACH</span>
                        <h2>
                            YOUR GOALS.
                            <br />
                            <span>YOUR TRAINING PLAN.</span>
                        </h2>
                        <p>
                            Looking for more focused support? Personal training
                            gives you dedicated time to work on your technique,
                            training routine and individual fitness goals.
                        </p>

                        <div className="trainers-personal-points">
                            <div>
                                <CheckCircle2 size={18} />
                                <span>Focused one-to-one guidance</span>
                            </div>
                            <div>
                                <CheckCircle2 size={18} />
                                <span>Training aligned with your goals</span>
                            </div>
                            <div>
                                <CheckCircle2 size={18} />
                                <span>Support with technique and consistency</span>
                            </div>
                        </div>

                        <Link
                            href="/contact?service=personal-training"
                            className="gym-button gym-button-primary"
                        >
                            Enquire About Personal Training
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="trainers-final-cta">
                <div className="gym-container trainers-final-inner">
                    <div>
                        <span className="trainers-eyebrow">LET'S GET STARTED</span>
                        <h2>
                            YOUR NEXT
                            <br />
                            <span>STRONGER STEP.</span>
                        </h2>
                        <p>
                            Meet the team, explore the gym and find the
                            support that fits your fitness journey.
                        </p>
                        <Link
                            href="/free-trial"
                            className="gym-button gym-button-primary"
                        >
                            Book Your Free Trial <ArrowUpRight size={19} />
                        </Link>
                    </div>

                    <motion.div
                        className="trainers-final-icon"
                        animate={{ rotate: [0, 7, 0, -7, 0] }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <BicepsFlexed size={125} strokeWidth={1} />
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
