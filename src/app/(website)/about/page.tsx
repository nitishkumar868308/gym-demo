
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    Award,
    CheckCircle2,
    Dumbbell,
    HeartPulse,
    MoveUpRight,
    ShieldCheck,
    Sparkles,
    Target,
    Trophy,
    Users,
    Zap,
} from "lucide-react";
import GymImage from "@/components/shared/GymImage";
import "./about.css";

const values = [
    {
        icon: Target,
        number: "01",
        title: "PURPOSE OVER PRESSURE",
        description:
            "We believe fitness should have a purpose. Set meaningful goals, find your pace and focus on steady progress.",
    },
    {
        icon: ShieldCheck,
        number: "02",
        title: "QUALITY IN EVERY DETAIL",
        description:
            "From training spaces to coaching guidance, we value a thoughtful environment that supports your routine.",
    },
    {
        icon: Users,
        number: "03",
        title: "A COMMUNITY THAT SUPPORTS",
        description:
            "Fitness feels better when you are surrounded by people who encourage you to keep showing up.",
    },
    {
        icon: Zap,
        number: "04",
        title: "PROGRESS THAT LASTS",
        description:
            "We focus on consistency, good habits and practical training that can become part of everyday life.",
    },
];

const facilities = [
    {
        number: "01",
        title: "STRENGTH & WEIGHT ZONE",
        description:
            "A dedicated space for resistance training, strength development and focused workouts.",
        image:
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    },
    {
        number: "02",
        title: "CARDIO & CONDITIONING",
        description:
            "An environment designed to support stamina, cardiovascular fitness and active training.",
        image:
            "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=85",
    },
    {
        number: "03",
        title: "FUNCTIONAL TRAINING",
        description:
            "Space for movement-based workouts that develop balance, coordination and all-round fitness.",
        image:
            "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=85",
    },
];

const milestones = [
    {
        number: "01",
        title: "DISCOVER YOUR GOALS",
        description:
            "Understand what you want from your fitness journey and choose a direction that feels right.",
    },
    {
        number: "02",
        title: "FIND YOUR ROUTINE",
        description:
            "Explore training programs, meet the team and create a routine that fits your lifestyle.",
    },
    {
        number: "03",
        title: "BUILD YOUR MOMENTUM",
        description:
            "Keep showing up, stay consistent and recognise the progress you make along the way.",
    },
];

const brandStats = [
    { value: "09+", label: "TRAINING PROGRAMS" },
    { value: "ALL", label: "FITNESS LEVELS" },
    { value: "100%", label: "COMMITMENT TO PROGRESS" },
];

export default function AboutPage() {
    return (
        <main className="gym-about-page">

            {/* HERO */}
            <section className="about-hero">
                <div className="gym-container about-hero-grid">
                    <motion.div
                        className="about-hero-content"
                        initial={{ opacity: 0, x: -55 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="about-eyebrow">
                            <span className="gym-live-dot" />
                            GET TO KNOW GYMFIT
                        </span>

                        <h1>
                            MORE THAN
                            <br />
                            <span>A GYM.</span>
                            <br />
                            A STRONGER
                            <br />
                            WAY OF LIFE.
                        </h1>

                        <p>
                            We are here to make fitness a meaningful part of
                            your life. A place to move with purpose, build
                            confidence and keep discovering your strength.
                        </p>

                        <div className="about-hero-actions">
                            <a
                                href="#our-story"
                                className="gym-button gym-button-primary"
                            >
                                Discover Our Story <ArrowUpRight size={19} />
                            </a>

                            <Link href="/programs" className="about-text-link">
                                Explore Programs <ArrowRight size={18} />
                            </Link>
                        </div>

                        <div className="about-hero-stats">
                            {brandStats.map((stat) => (
                                <div key={stat.label}>
                                    <strong>{stat.value}</strong>
                                    <span>{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-hero-visual"
                        initial={{ opacity: 0, x: 55, scale: 0.94 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                            duration: 1,
                            delay: 0.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <GymImage
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=90"
                            alt="Modern GYMFIT style fitness training environment"
                            className="about-hero-image"
                            imageClassName="about-hero-photo"
                            priority
                            sizes="(max-width: 800px) 100vw, 50vw"
                        />

                        <motion.div
                            className="about-hero-floating-card"
                            animate={{ y: [0, -12, 0] }}
                            transition={{
                                duration: 4.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <span><Dumbbell size={22} /></span>
                            <div>
                                <strong>TRAIN WITH PURPOSE</strong>
                                <small>GROW STRONGER EVERY DAY</small>
                            </div>
                        </motion.div>

                        <div className="about-hero-image-caption">
                            <span>THE GYMFIT PHILOSOPHY</span>
                            <strong>STRONGER STARTS HERE.</strong>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* STORY */}
            <section className="about-story-section" id="our-story">
                <div className="gym-container about-story-grid">
                    <div className="about-story-visual">
                        <GymImage
                            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85"
                            alt="Fitness coaching and gym training"
                            className="about-story-image"
                            imageClassName="about-story-photo"
                            sizes="(max-width: 800px) 100vw, 45vw"
                        />

                        <div className="about-story-image-label">
                            <span>BUILT ON</span>
                            <strong>CONSISTENCY.</strong>
                        </div>

                        <div className="about-story-number">
                            <span>GYMFIT</span>
                            <strong>YOUR FITNESS. YOUR JOURNEY.</strong>
                        </div>
                    </div>

                    <motion.div
                        className="about-story-content"
                        initial={{ opacity: 0, x: 45 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="about-eyebrow">OUR STORY</span>

                        <h2>
                            FITNESS WITH
                            <br />
                            <span>A BIGGER PURPOSE.</span>
                        </h2>

                        <p>
                            GYMFIT is built around a simple belief: fitness
                            should help you feel stronger, more confident
                            and more capable in everyday life.
                        </p>

                        <p>
                            We bring together training spaces, different
                            fitness programs and supportive coaching to
                            create an environment where people can work
                            towards their own goals.
                        </p>

                        <p>
                            Whether you are taking your first step into a
                            gym or looking for a new training challenge,
                            your journey deserves focus, encouragement
                            and room to grow.
                        </p>

                        <div className="about-story-points">
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Training for different goals and levels</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Guidance that values good technique</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>A positive approach to everyday fitness</span>
                            </div>
                        </div>

                        <Link
                            href="/trainers"
                            className="about-inline-link"
                        >
                            Meet Our Trainers <MoveUpRight size={17} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* MISSION AND VISION */}
            <section className="about-mission-section">
                <div className="gym-container">
                    <div className="about-section-heading">
                        <span className="about-eyebrow">WHAT DRIVES US</span>
                        <h2>
                            OUR PURPOSE.
                            <br />
                            <span>OUR DIRECTION.</span>
                        </h2>
                        <p>
                            The ideas behind the way we train, support and
                            create a better fitness experience.
                        </p>
                    </div>

                    <div className="about-mission-grid">
                        <motion.article
                            className="about-mission-card about-mission-primary"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="about-mission-icon">
                                <Target size={29} />
                            </span>
                            <span className="about-mission-label">OUR MISSION</span>
                            <h3>
                                MAKE FITNESS
                                <br />
                                <span>MEANINGFUL.</span>
                            </h3>
                            <p>
                                To create a welcoming, motivating and
                                goal-focused environment where people
                                can build strength, improve fitness and
                                develop habits that support a healthier
                                lifestyle.
                            </p>
                            <span className="about-mission-watermark">01</span>
                        </motion.article>

                        <motion.article
                            className="about-mission-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.12 }}
                        >
                            <span className="about-mission-icon">
                                <Sparkles size={29} />
                            </span>
                            <span className="about-mission-label">OUR VISION</span>
                            <h3>
                                INSPIRE A
                                <br />
                                <span>STRONGER FUTURE.</span>
                            </h3>
                            <p>
                                To build a fitness community where movement,
                                confidence and consistency become part of
                                everyday life, inspiring people to keep
                                moving forward.
                            </p>
                            <span className="about-mission-watermark">02</span>
                        </motion.article>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="about-values-section">
                <div className="gym-container">
                    <div className="about-section-heading">
                        <span className="about-eyebrow">WHAT WE STAND FOR</span>
                        <h2>
                            OUR VALUES.
                            <br />
                            <span>OUR FOUNDATION.</span>
                        </h2>
                        <p>
                            The principles that shape our approach to
                            training and the experience we want to create.
                        </p>
                    </div>

                    <div className="about-values-grid">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <motion.article
                                    className="about-value-card"
                                    key={value.number}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="about-value-top">
                                        <span className="about-value-icon">
                                            <Icon size={25} />
                                        </span>
                                        <span className="about-value-number">
                                            {value.number}
                                        </span>
                                    </div>
                                    <h3>{value.title}</h3>
                                    <p>{value.description}</p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FACILITIES */}
            <section className="about-facilities-section">
                <div className="gym-container">
                    <div className="about-section-heading">
                        <span className="about-eyebrow">YOUR SPACE TO GROW</span>
                        <h2>
                            MADE FOR
                            <br />
                            <span>YOUR NEXT REP.</span>
                        </h2>
                        <p>
                            Explore different training environments designed
                            to support a varied and balanced fitness routine.
                        </p>
                    </div>

                    <div className="about-facilities-grid">
                        {facilities.map((facility, index) => (
                            <motion.article
                                className="about-facility-card"
                                key={facility.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="about-facility-image">
                                    <GymImage
                                        src={facility.image}
                                        alt={facility.title}
                                        className="about-facility-image-wrapper"
                                        imageClassName="about-facility-photo"
                                        sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw"
                                    />
                                    <span>{facility.number}</span>
                                </div>

                                <div className="about-facility-content">
                                    <h3>{facility.title}</h3>
                                    <p>{facility.description}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div className="about-facilities-link-wrap">
                        <Link href="/programs" className="about-inline-link">
                            Explore All Programs <MoveUpRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* JOURNEY */}
            <section className="about-journey-section">
                <div className="gym-container about-journey-grid">
                    <div className="about-journey-content">
                        <span className="about-eyebrow">YOUR JOURNEY STARTS WITH YOU</span>
                        <h2>
                            SMALL STEPS.
                            <br />
                            <span>STRONGER HABITS.</span>
                        </h2>
                        <p>
                            There is no single path to fitness. Start where
                            you are, find a routine that works for you and
                            keep building from there.
                        </p>

                        <div className="about-journey-steps">
                            {milestones.map((milestone) => (
                                <div
                                    className="about-journey-step"
                                    key={milestone.number}
                                >
                                    <span>{milestone.number}</span>
                                    <div>
                                        <h3>{milestone.title}</h3>
                                        <p>{milestone.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/free-trial"
                            className="gym-button gym-button-primary"
                        >
                            Take Your First Step <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="about-journey-visual">
                        <GymImage
                            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85"
                            alt="Athlete focused on fitness training"
                            className="about-journey-image"
                            imageClassName="about-journey-photo"
                            sizes="(max-width: 800px) 100vw, 45vw"
                        />
                        <div className="about-journey-image-caption">
                            <span>SHOW UP.</span>
                            <strong>KEEP GROWING.</strong>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="about-final-cta">
                <div className="gym-container about-final-inner">
                    <div>
                        <span className="about-eyebrow">WELCOME TO GYMFIT</span>
                        <h2>
                            YOUR STORY.
                            <br />
                            <span>YOUR STRENGTH.</span>
                        </h2>
                        <p>
                            Discover a place where you can move with purpose
                            and make fitness part of your everyday life.
                        </p>

                        <div className="about-final-actions">
                            <Link
                                href="/free-trial"
                                className="gym-button gym-button-primary"
                            >
                                Book a Free Trial <ArrowUpRight size={19} />
                            </Link>
                            <Link href="/contact" className="about-text-link">
                                Get in Touch <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    <motion.div
                        className="about-final-icon"
                        animate={{ rotate: [0, 7, 0, -7, 0] }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Trophy size={125} strokeWidth={1} />
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
