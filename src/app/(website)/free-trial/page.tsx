
"use client";

import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Dumbbell,
    HeartPulse,
    ShieldCheck,
    Target,
    UserRound,
} from "lucide-react";
import "./free-trial.css";

const trialSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, "Enter at least 2 characters.")
        .max(60, "Name is too long.")
        .required("Full name is required."),
    email: Yup.string()
        .trim()
        .email("Enter a valid email.")
        .required("Email is required."),
    phone: Yup.string()
        .trim()
        .matches(/^[+]?[\d\s()-]{7,18}$/, "Enter a valid phone number.")
        .required("Phone number is required."),
    date: Yup.string()
        .required("Please choose a preferred date.")
        .test("future-date", "Choose today or a future date.", (value) => {
            if (!value) return false;
            const selected = new Date(`${value}T00:00:00`);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return selected >= today;
        }),
    time: Yup.string().required("Please select a preferred time."),
    goal: Yup.string().required("Please select your fitness goal."),
    experience: Yup.string().required("Please select your experience level."),
    message: Yup.string().max(500, "Message must be under 500 characters."),
});

type TrialValues = {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    goal: string;
    experience: string;
    message: string;
};

const trialBenefits = [
    "Explore the gym and training facilities",
    "Discuss your fitness goals with the team",
    "Understand available programs and memberships",
    "Experience the GYMFIT training environment",
];

export default function FreeTrialPage() {
    const [submitting, setSubmitting] = useState(false);
    const [today, setToday] = useState("");

    useEffect(() => {
        const date = new Date();
        const localDate = new Date(
            date.getTime() - date.getTimezoneOffset() * 60000
        );

        setToday(localDate.toISOString().split("T")[0]);
    }, []);
    const formik = useFormik<TrialValues>({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            date: "",
            time: "",
            goal: "",
            experience: "",
            message: "",
        },
        validationSchema: trialSchema,
        onSubmit: async (values, { resetForm }) => {
            setSubmitting(true);

            try {
                const key = "gym-free-trial-requests-v1";
                const stored = localStorage.getItem(key);
                const existing = stored ? JSON.parse(stored) : [];

                if (!Array.isArray(existing)) {
                    throw new Error("Invalid booking data.");
                }

                const request = {
                    id: `TRIAL-${Date.now()}`,
                    ...values,
                    status: "pending",
                    createdAt: new Date().toISOString(),
                };

                localStorage.setItem(key, JSON.stringify([request, ...existing]));

                toast.success("Your free trial request has been saved!");
                resetForm();
            } catch {
                toast.error("Unable to save your request. Please try again.");
            } finally {
                setSubmitting(false);
            }
        },
    });

    const error = (field: keyof TrialValues) =>
        formik.touched[field] && formik.errors[field];

    return (
        <main className="gym-trial-page">
            <section className="trial-hero">
                <div className="gym-container trial-hero-grid">
                    <motion.div
                        className="trial-hero-content"
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="trial-eyebrow">
                            <span className="gym-live-dot" />
                            YOUR FIRST STEP STARTS HERE
                        </span>

                        <h1>
                            TRY GYMFIT.
                            <br />
                            <span>FIND YOUR</span>
                            <br />
                            STRONG.
                        </h1>

                        <p>
                            Experience the energy, explore the facilities
                            and discover a training environment built
                            around your goals.
                        </p>

                        <div className="trial-hero-points">
                            <div><CheckCircle2 size={18} /> Explore the gym</div>
                            <div><CheckCircle2 size={18} /> Discuss your goals</div>
                            <div><CheckCircle2 size={18} /> Find your program</div>
                        </div>

                        <a href="#trial-booking" className="gym-button gym-button-primary">
                            Book Your Free Trial <ArrowUpRight size={18} />
                        </a>
                    </motion.div>

                    <motion.div
                        className="trial-hero-visual"
                        initial={{ opacity: 0, x: 40, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <div className="trial-hero-image" />
                        <motion.div
                            className="trial-floating-card"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <span><Dumbbell size={22} /></span>
                            <div>
                                <strong>START WITH ONE STEP</strong>
                                <small>YOUR FITNESS JOURNEY</small>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <section className="trial-benefits-section">
                <div className="gym-container">
                    <div className="trial-section-heading">
                        <span className="trial-eyebrow">YOUR FIRST VISIT</span>
                        <h2>
                            MORE THAN
                            <br />
                            <span>A WORKOUT.</span>
                        </h2>
                        <p>
                            Use your trial visit to get familiar with
                            GYMFIT and decide what works for you.
                        </p>
                    </div>

                    <div className="trial-benefits-grid">
                        {trialBenefits.map((benefit, index) => (
                            <div className="trial-benefit-card" key={benefit}>
                                <span className="trial-benefit-number">
                                    0{index + 1}
                                </span>
                                <CheckCircle2 size={23} />
                                <strong>{benefit}</strong>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="trial-booking-section" id="trial-booking">
                <div className="gym-container trial-booking-grid">
                    <div className="trial-booking-content">
                        <span className="trial-eyebrow">RESERVE YOUR VISIT</span>
                        <h2>
                            LET'S GET
                            <br />
                            <span>YOU STARTED.</span>
                        </h2>
                        <p>
                            Share a few details and your preferred visit
                            time. Your request will be saved in this demo
                            so it can be connected to the admin CRM later.
                        </p>

                        <div className="trial-booking-perks">
                            <div>
                                <CalendarDays size={21} />
                                <span>
                                    <strong>Choose your date</strong>
                                    <small>Select a day that works for you.</small>
                                </span>
                            </div>
                            <div>
                                <Clock3 size={21} />
                                <span>
                                    <strong>Choose your time</strong>
                                    <small>Tell us your preferred time slot.</small>
                                </span>
                            </div>
                            <div>
                                <Target size={21} />
                                <span>
                                    <strong>Share your goal</strong>
                                    <small>Help us understand what you want to achieve.</small>
                                </span>
                            </div>
                        </div>

                        <div className="trial-booking-note">
                            <ShieldCheck size={19} />
                            Demo booking only. No payment is required and no
                            confirmation message is sent.
                        </div>
                    </div>

                    <motion.div
                        className="trial-form-card"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="trial-form-heading">
                            <div>
                                <span>GYMFIT EXPERIENCE</span>
                                <h3>Book a Free Trial</h3>
                            </div>
                            <span className="trial-form-icon"><UserRound size={22} /></span>
                        </div>

                        <form onSubmit={formik.handleSubmit} noValidate>
                            <div className="trial-form-row">
                                <div className="trial-field">
                                    <label htmlFor="trial-name">Full Name *</label>
                                    <input
                                        id="trial-name"
                                        name="name"
                                        placeholder="Your full name"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={error("name") ? "has-error" : ""}
                                    />
                                    {error("name") && <small>{formik.errors.name}</small>}
                                </div>

                                <div className="trial-field">
                                    <label htmlFor="trial-email">Email Address *</label>
                                    <input
                                        id="trial-email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={error("email") ? "has-error" : ""}
                                    />
                                    {error("email") && <small>{formik.errors.email}</small>}
                                </div>
                            </div>

                            <div className="trial-form-row">
                                <div className="trial-field">
                                    <label htmlFor="trial-phone">Phone Number *</label>
                                    <input
                                        id="trial-phone"
                                        name="phone"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        value={formik.values.phone}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={error("phone") ? "has-error" : ""}
                                    />
                                    {error("phone") && <small>{formik.errors.phone}</small>}
                                </div>

                                <div className="trial-field">
                                    <label htmlFor="trial-date">Preferred Date *</label>
                                    <input
                                        id="trial-date"
                                        name="date"
                                        type="date"
                                        min={today}
                                        value={formik.values.date}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={error("date") ? "has-error" : ""}
                                    />
                                    {error("date") && <small>{formik.errors.date}</small>}
                                </div>
                            </div>

                            <div className="trial-form-row">
                                <div className="trial-field">
                                    <label htmlFor="trial-time">Preferred Time *</label>
                                    <select
                                        id="trial-time"
                                        name="time"
                                        value={formik.values.time}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={error("time") ? "has-error" : ""}
                                    >
                                        <option value="">Select time</option>
                                        <option value="5 AM – 7 AM">5 AM – 7 AM</option>
                                        <option value="7 AM – 9 AM">7 AM – 9 AM</option>
                                        <option value="9 AM – 12 PM">9 AM – 12 PM</option>
                                        <option value="12 PM – 3 PM">12 PM – 3 PM</option>
                                        <option value="3 PM – 6 PM">3 PM – 6 PM</option>
                                        <option value="6 PM – 9 PM">6 PM – 9 PM</option>
                                    </select>
                                    {error("time") && <small>{formik.errors.time}</small>}
                                </div>

                                <div className="trial-field">
                                    <label htmlFor="trial-goal">Fitness Goal *</label>
                                    <select
                                        id="trial-goal"
                                        name="goal"
                                        value={formik.values.goal}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={error("goal") ? "has-error" : ""}
                                    >
                                        <option value="">Select goal</option>
                                        <option value="Weight Loss">Weight Loss</option>
                                        <option value="Muscle Building">Muscle Building</option>
                                        <option value="Strength Training">Strength Training</option>
                                        <option value="General Fitness">General Fitness</option>
                                        <option value="Flexibility">Flexibility</option>
                                        <option value="Overall Wellness">Overall Wellness</option>
                                    </select>
                                    {error("goal") && <small>{formik.errors.goal}</small>}
                                </div>
                            </div>

                            <div className="trial-field">
                                <label htmlFor="trial-experience">Fitness Experience *</label>
                                <select
                                    id="trial-experience"
                                    name="experience"
                                    value={formik.values.experience}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className={error("experience") ? "has-error" : ""}
                                >
                                    <option value="">Choose your experience</option>
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                    <option value="Returning After a Break">Returning After a Break</option>
                                </select>
                                {error("experience") && <small>{formik.errors.experience}</small>}
                            </div>

                            <div className="trial-field">
                                <label htmlFor="trial-message">Anything else? (Optional)</label>
                                <textarea
                                    id="trial-message"
                                    name="message"
                                    rows={4}
                                    maxLength={500}
                                    placeholder="Tell us anything you would like us to know..."
                                    value={formik.values.message}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                <span className="trial-character-count">
                                    {formik.values.message.length}/500
                                </span>
                            </div>

                            <button
                                type="submit"
                                className="gym-button gym-button-primary trial-submit"
                                disabled={submitting}
                            >
                                {submitting ? "Submitting..." : "Submit Trial Request"}
                                <ArrowRight size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            <section className="trial-final-cta">
                <div className="gym-container">
                    <HeartPulse size={36} />
                    <h2>
                        YOUR GOALS.
                        <br />
                        <span>YOUR JOURNEY.</span>
                    </h2>
                    <p>One visit can be the beginning of something stronger.</p>
                </div>
            </section>
        </main>
    );
}
