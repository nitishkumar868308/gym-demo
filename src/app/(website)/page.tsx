
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useAppData } from "@/context/AppDataProvider";
import {
    ArrowRight,
    ArrowUpRight,
    Dumbbell,
    HeartPulse,
    Flame,
    Target,
    Activity,
    CheckCircle2,
    Clock3,
    Users,
    Trophy,
    Star,
    ShieldCheck,
    Zap,
    MoveUpRight,
} from "lucide-react";
import "./home.css";
import GymImage from "@/components/shared/GymImage";
import Image from "next/image";

const programs = [
    {
        title: "Weight Training",
        description: "Build strength and develop a stronger physique.",
        icon: Dumbbell,
        number: "01",
    },
    {
        title: "Strength Training",
        description: "Push your limits with structured strength workouts.",
        icon: Trophy,
        number: "02",
    },
    {
        title: "Personal Training",
        description: "Get individual guidance from expert fitness coaches.",
        icon: Target,
        number: "03",
    },
    {
        title: "Cardio Fitness",
        description: "Improve stamina, endurance and heart health.",
        icon: HeartPulse,
        number: "04",
    },
    {
        title: "Weight Loss",
        description: "Follow a structured program to reach your goals.",
        icon: Flame,
        number: "05",
    },
    {
        title: "Muscle Building",
        description: "Train smarter and work towards lean muscle growth.",
        icon: Activity,
        number: "06",
    },
    {
        title: "Cross Training",
        description: "Combine different training styles for total fitness.",
        icon: Zap,
        number: "07",
    },
    {
        title: "Yoga & Flexibility",
        description: "Improve mobility, balance and body awareness.",
        icon: HeartPulse,
        number: "08",
    },
    {
        title: "Functional Training",
        description: "Build strength for everyday movement and performance.",
        icon: ShieldCheck,
        number: "09",
    },
];

const reasons = [
    {
        icon: Users,
        title: "Expert Trainers",
        description: "Get guidance and motivation from experienced fitness professionals.",
    },
    {
        icon: Dumbbell,
        title: "Modern Equipment",
        description: "Train with quality equipment in a well-equipped fitness environment.",
    },
    {
        icon: Target,
        title: "Goal-Based Programs",
        description: "Choose structured programs designed around your fitness goals.",
    },
    {
        icon: Clock3,
        title: "Flexible Timings",
        description: "Make fitness part of your routine with convenient training hours.",
    },
];

const testimonials = [
    {
        name: "Rahul Sharma",
        role: "GYMFIT Member",
        quote:
            "The training environment and guidance have helped me become more consistent with my fitness routine.",
        rating: 5,
    },
    {
        name: "Priya Verma",
        role: "GYMFIT Member",
        quote:
            "I love the atmosphere here. The trainers are supportive and every workout feels purposeful.",
        rating: 5,
    },
    {
        name: "Aman Singh",
        role: "GYMFIT Member",
        quote:
            "A great place to focus on strength, fitness and personal improvement. The experience is excellent.",
        rating: 5,
    },
];

const facilities = [
    {
        title: "Strength Zone",
        subtitle: "Build your foundation",
        image:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Cardio Zone",
        subtitle: "Improve your endurance",
        image:
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Functional Area",
        subtitle: "Move better, perform better",
        image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
    },
];

function SectionHeading({
    eyebrow,
    title,
    description,
    light = false,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    light?: boolean;
}) {
    return (
        <div className={`gym-section-heading ${light ? "light" : ""}`}>
            <span className="gym-eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            {description && <p>{description}</p>}
        </div>
    );
}

export default function HomePage() {
    const { database } = useAppData();

    const content = database?.websiteContent;

    const membershipPlans =
        database?.membershipPlans?.filter((plan) => plan.active) ?? [];

    const trainers = database?.trainers ?? [];

    const activeTrainers = trainers.filter((trainer) => trainer.active);

    const displayTrainers = activeTrainers.slice(0, 3);

    const activeTestimonials =
        database?.testimonials?.filter((item) => item.active) ?? [];

    const displayTestimonials =
        activeTestimonials.length > 0
            ? activeTestimonials.slice(0, 3)
            : testimonials;

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price);

    return (
        <div className="gym-home">
            {/* HERO SECTION */}

            <section className="gym-hero">
                <div className="gym-container gym-hero-grid">
                    {/* LEFT CONTENT */}
                    <motion.div
                        className="gym-hero-content"
                        initial={{ opacity: 0, x: -70 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <motion.div
                            className="gym-hero-tag"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.7 }}
                        >
                            <span className="gym-live-dot" />
                            YOUR FITNESS. YOUR JOURNEY.
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                            transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
                        >
                            {content?.heroTitle || (
                                <>
                                    BUILD YOUR
                                    <br />
                                    <span>STRONGER</span>
                                    <br />
                                    SELF.
                                </>
                            )}
                        </motion.h1>

                        <motion.p
                            className="gym-hero-description"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                        >
                            {content?.heroSubtitle ||
                                "Train with purpose. Build confidence. Discover what your body is capable of. Your next chapter starts here."}
                        </motion.p>

                        <motion.div
                            className="gym-hero-buttons"
                            initial={{ opacity: 0, y: 35 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.8 }}
                        >
                            <Link href="/free-trial" className="gym-button gym-button-primary">
                                Start Your Journey <ArrowUpRight size={19} />
                            </Link>

                            <Link href="/programs" className="gym-button gym-button-outline">
                                Explore Programs <ArrowRight size={18} />
                            </Link>
                        </motion.div>

                        <motion.div
                            className="gym-hero-proof"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5, duration: 0.8 }}
                        >
                            <div className="gym-proof-avatars">
                                <span>R</span>
                                <span>P</span>
                                <span>A</span>
                                <span>+</span>
                            </div>
                            <div>
                                <strong>One goal. One community.</strong>
                                <small>Stronger together, every day.</small>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT VISUAL */}
                    <motion.div
                        className="gym-hero-visual"
                        initial={{ opacity: 0, x: 70, scale: 0.88 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <motion.div
                            className="gym-hero-image-frame"
                            animate={{
                                y: [0, -9, 0],
                                scale: [1, 1.025, 1],
                            }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <GymImage
                                src={content?.heroImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=90"}
                                alt="Premium gym training environment"
                                className="gym-hero-image-wrapper"
                                imageClassName="gym-hero-main-image"
                                priority
                                sizes="(max-width: 800px) 100vw, 50vw"
                            />
                            <div className="gym-image-overlay" />

                            {/* CHILD CHARACTER IMAGE/VIDEO SLOT */}
                            {/* <div className="gym-hero-character-slot">
                                <motion.div
                                    className="gym-character-animation"
                                    animate={{
                                        y: [0, -8, 0],
                                        scale: [1, 1.015, 1],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <Image
                                        src="/boy-gym.png"
                                        alt="Boy exercising with dumbbells"
                                        fill
                                        priority
                                        sizes="(max-width: 800px) 70vw, 35vw"
                                        className="gym-character-image"
                                    />
                                </motion.div>
                            </div> */}
                        </motion.div>

                        {/* FLOATING CARD 1 */}
                        <motion.div
                            className="gym-hero-floating-card gym-float-progress"
                            animate={{ y: [0, -13, 0], rotate: [0, 2, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <span className="gym-floating-icon">
                                <Dumbbell size={22} />
                            </span>
                            <div>
                                <strong>NO LIMITS.</strong>
                                <small>JUST PROGRESS.</small>
                            </div>
                        </motion.div>

                        {/* FLOATING CARD 2 */}
                        <motion.div
                            className="gym-hero-info-card gym-float-strength"
                            animate={{ y: [0, 12, 0], x: [0, 5, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <span className="gym-info-icon">
                                <Activity size={19} />
                            </span>
                            <div>
                                <strong>+12%</strong>
                                <small>STRENGTH GAIN</small>
                            </div>
                        </motion.div>

                        {/* FLOATING CARD 3 */}
                        <motion.div
                            className="gym-hero-info-card gym-float-consistency"
                            animate={{ y: [0, -10, 0], x: [0, -5, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <span className="gym-info-icon">
                                <Target size={19} />
                            </span>
                            <div>
                                <strong>98%</strong>
                                <small>CONSISTENCY</small>
                            </div>
                        </motion.div>

                        {/* FLOATING CARD 4 */}
                        <motion.div
                            className="gym-hero-mini-label"
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Zap size={15} />
                            EVERY REP COUNTS
                        </motion.div>

                        <div className="gym-hero-vertical-text">TRAIN · GROW · REPEAT</div>
                        <div className="gym-hero-number">01 / 09</div>
                    </motion.div>
                </div>

                <div className="gym-hero-bottom">
                    <div className="gym-container gym-hero-bottom-inner">
                        <span>STRENGTH</span>
                        <span>DISCIPLINE</span>
                        <span>PERFORMANCE</span>
                        <span>TRANSFORMATION</span>
                    </div>
                </div>
            </section>


            {/* INTRODUCTION */}
            <section className="gym-intro section-padding">
                <div className="gym-container gym-intro-grid">
                    <div className="gym-intro-visual">
                        <GymImage
                            src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1400&q=90"
                            alt="Athlete training at GYMFIT"
                            className="gym-intro-image-wrapper"
                            imageClassName="gym-intro-main-image"
                        />
                        <div className="gym-intro-badge">
                            <strong>100%</strong>
                            <span>COMMITMENT</span>
                        </div>
                    </div>

                    <div className="gym-intro-content">
                        <span className="gym-eyebrow">MORE THAN A GYM</span>
                        <h2>
                            {content?.aboutTitle || (
                                <>
                                    YOUR GOALS.
                                    <br />
                                    <span>OUR PASSION.</span>
                                </>
                            )}
                        </h2>
                        <p>
                            {content?.aboutDescription ||
                                "GYMFIT is built around one simple belief: everyone deserves the opportunity to become stronger, healthier and more confident. We bring together expert guidance, quality equipment and a motivating fitness environment."}
                        </p>

                        <div className="gym-intro-points">
                            <div><CheckCircle2 size={19} /> Training for every fitness level</div>
                            <div><CheckCircle2 size={19} /> Supportive fitness community</div>
                            <div><CheckCircle2 size={19} /> Programs focused on your goals</div>
                        </div>

                        <Link href="/about" className="gym-text-link">
                            Discover Our Story <ArrowUpRight size={19} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="gym-reasons section-padding">
                <div className="gym-container">
                    <SectionHeading
                        eyebrow="THE GYMFIT DIFFERENCE"
                        title="WHY TRAIN WITH US?"
                        description="Everything you need to make every workout count."
                    />

                    <div className="gym-reasons-grid">
                        {reasons.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    className="gym-reason-card"
                                    key={item.title}
                                    initial={{ opacity: 0, y: 22 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08 }}
                                >
                                    <span className="gym-reason-icon"><Icon size={25} /></span>
                                    <span className="gym-card-number">0{index + 1}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* PROGRAMS */}
            <section className="gym-programs section-padding">
                <div className="gym-container">
                    <div className="gym-section-top">
                        <SectionHeading
                            eyebrow="TRAIN YOUR WAY"
                            title="FIND YOUR PROGRAM."
                            description="Different goals. Different journeys. One place to get started."
                        />
                        <Link href="/programs" className="gym-text-link">
                            View All Programs <ArrowUpRight size={19} />
                        </Link>
                    </div>

                    <div className="gym-program-grid">
                        {programs.map((program, index) => {
                            const Icon = program.icon;

                            return (
                                <Link
                                    href="/programs"
                                    className="gym-program-card"
                                    key={program.title}
                                >
                                    <span className="gym-program-number">{program.number}</span>
                                    <span className="gym-program-icon"><Icon size={27} /></span>
                                    <h3>{program.title}</h3>
                                    <p>{program.description}</p>
                                    <span className="gym-program-arrow"><ArrowUpRight size={20} /></span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* MEMBERSHIP */}
            <section className="gym-membership section-padding">
                <div className="gym-container">
                    <SectionHeading
                        eyebrow="INVEST IN YOURSELF"
                        title="CHOOSE YOUR MEMBERSHIP."
                        description="Find a plan that fits your goals and your routine."
                    />

                    {membershipPlans.length > 0 ? (
                        <div className="gym-plan-grid">
                            {membershipPlans.map((plan, index) => (
                                <motion.div
                                    className={`gym-plan-card ${plan.popular ? "featured" : ""}`}
                                    key={plan.id}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    {plan.popular && (
                                        <span className="gym-popular-label">MOST POPULAR</span>
                                    )}

                                    <span className="gym-plan-name">{plan.name}</span>
                                    <p className="gym-plan-description">{plan.description}</p>

                                    <div className="gym-plan-price">
                                        <strong>{formatPrice(Number(plan.price))}</strong>
                                        <span>/ {plan.duration}</span>
                                    </div>

                                    <div className="gym-plan-divider" />

                                    <div className="gym-plan-features">
                                        {plan.features.map((feature, featureIndex) => (
                                            <div key={`${plan.id}-${featureIndex}`}>
                                                <CheckCircle2 size={17} />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        href={`/member/register?plan=${encodeURIComponent(plan.id)}`}
                                        className={`gym-plan-button ${plan.popular ? "primary" : ""}`}
                                    >
                                        Choose This Plan <ArrowUpRight size={17} />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="gym-empty-plans">
                            <Dumbbell size={30} />
                            <h3>Membership plans coming soon</h3>
                            <p>Our team is preparing membership options for you.</p>
                            <Link href="/contact" className="gym-text-link">
                                Contact Us <ArrowRight size={17} />
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* TRAINERS */}
            <section className="gym-trainers section-padding">
                <div className="gym-container">
                    <div className="gym-section-top">
                        <SectionHeading
                            eyebrow="MEET YOUR COACHES"
                            title="TRAIN WITH THE BEST."
                            description="The right guidance can make every step of your fitness journey count."
                        />
                        <Link href="/trainers" className="gym-text-link">
                            Meet All Trainers <ArrowUpRight size={19} />
                        </Link>
                    </div>

                    {displayTrainers.length > 0 ? (
                        <div className="gym-trainer-grid">
                            {displayTrainers.map((trainer, index) => (
                                <div className="gym-trainer-card" key={trainer.id}>
                                    <div className="gym-trainer-image">
                                        {trainer.image ? (
                                            <GymImage
                                                src={trainer.image}
                                                alt={trainer.name}
                                                className="gym-trainer-image-wrapper"
                                                imageClassName="gym-trainer-main-image"
                                            />
                                        ) : (
                                            <div className="gym-trainer-placeholder">
                                                <Dumbbell size={40} />
                                            </div>
                                        )}
                                        <span>0{index + 1}</span>
                                    </div>
                                    <div className="gym-trainer-info">
                                        <h3>{trainer.name}</h3>
                                        <p>{trainer.specialization}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="gym-trainer-empty">
                            <Users size={30} />
                            <p>Our expert training team will be introduced here soon.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* FACILITIES */}
            <section className="gym-facilities section-padding">
                <div className="gym-container">
                    <SectionHeading
                        eyebrow="BUILT FOR PERFORMANCE"
                        title="YOUR SPACE TO GET STRONGER."
                        description="Explore the spaces designed to support every kind of workout."
                        light
                    />

                    <div className="gym-facility-grid">
                        {facilities.map((facility, index) => (
                            <Link
                                href="/about"
                                className="gym-facility-card"
                                key={facility.title}
                            >
                                <GymImage
                                    src={facility.image}
                                    alt={facility.title}
                                    className="gym-facility-image-wrapper"
                                    imageClassName="gym-facility-main-image"
                                />
                                <div className="gym-facility-overlay">
                                    <span>0{index + 1} / FACILITY</span>
                                    <h3>{facility.title}</h3>
                                    <p>{facility.subtitle}</p>
                                    <ArrowUpRight size={23} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* SUCCESS STORY / STATS */}
            <section className="gym-stats section-padding">
                <div className="gym-container gym-stats-inner">
                    <div className="gym-stats-heading">
                        <span className="gym-eyebrow">PROGRESS STARTS HERE</span>
                        <h2>
                            SMALL STEPS.
                            <br />
                            <span>BIG CHANGES.</span>
                        </h2>
                        <p>
                            Fitness is not about being perfect. It is about showing up,
                            putting in the work and getting better every day.
                        </p>
                        <Link href="/free-trial" className="gym-button gym-button-primary">
                            Start Your Journey <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="gym-stats-grid">
                        <div><strong>01</strong><span>YOUR FIRST STEP</span></div>
                        <div><strong>100%</strong><span>YOUR COMMITMENT</span></div>
                        <div><strong>365</strong><span>DAYS TO IMPROVE</span></div>
                        <div><strong>∞</strong><span>ROOM TO GROW</span></div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="gym-testimonials section-padding">
                <div className="gym-container">
                    <SectionHeading
                        eyebrow="MEMBER EXPERIENCES"
                        title="REAL PEOPLE. REAL PROGRESS."
                        description="A little motivation from the people who train with us."
                    />


                    <div className="gym-testimonial-grid">
                        {displayTestimonials.map((item, index) => (
                            <div
                                className="gym-testimonial-card"
                                key={"id" in item ? item.id : `${item.name}-${index}`}
                            >
                                <div className="gym-testimonial-stars">
                                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>

                                <p>
                                    “{"message" in item ? item.message : item.quote}”
                                </p>

                                <div className="gym-testimonial-person">
                                    <span>{item.name?.charAt(0) || "G"}</span>

                                    <div>
                                        <strong>{item.name}</strong>
                                        <small>{item.role || "GYMFIT Member"}</small>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* FINAL CTA */}
            <section className="gym-final-cta">
                <div className="gym-container gym-final-cta-inner">
                    <div>
                        <span className="gym-eyebrow">THE BEST TIME IS NOW</span>
                        <h2>
                            READY TO
                            <br />
                            <span>GET STRONGER?</span>
                        </h2>
                        <p>Your journey does not need to wait. Take the first step today.</p>
                    </div>

                    <Link href="/free-trial" className="gym-cta-circle">
                        <span>START YOUR</span>
                        <strong>FREE TRIAL</strong>
                        <ArrowUpRight size={29} />
                    </Link>
                </div>
            </section>

            {/* CONTACT STRIP */}
            <section className="gym-contact-strip">
                <div className="gym-container gym-contact-strip-inner">
                    <div>
                        <span>HAVE QUESTIONS?</span>
                        <strong>{content?.contactPhone || "+91 00000 00000"}</strong>
                    </div>
                    <Link href="/contact" className="gym-text-link">
                        Talk to Our Team <MoveUpRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
