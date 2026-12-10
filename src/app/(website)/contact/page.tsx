
"use client";

import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Dumbbell,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    ShieldCheck,
    Sparkles,
    Users,
} from "lucide-react";
import "./contact.css";

/*
  DEMO CONTACT DETAILS
  Replace these sample values with the gym's actual details
  when the Website Content / Admin Settings module is connected.
*/
const contactDetails = {
    phone: "+91 98765 43210",
    email: "hello@gymfit.com",
    address: "Add your gym's complete address here",
    mapSearch: "fitness gym",
};

const openingHours = [
    { day: "Monday – Friday", time: "5:00 AM – 10:00 PM" },
    { day: "Saturday", time: "6:00 AM – 9:00 PM" },
    { day: "Sunday", time: "7:00 AM – 1:00 PM" },
];

const faqs = [
    {
        question: "Can beginners join GYMFIT?",
        answer:
            "Yes. Our programs are designed for different fitness levels. You can start at your own pace and explore the training options that suit your goals.",
    },
    {
        question: "Can I visit before choosing a membership?",
        answer:
            "Yes. You can submit a free-trial request to arrange a visit and experience the gym before choosing a membership plan.",
    },
    {
        question: "Do you offer personal training?",
        answer:
            "Personal training options can be explored with our trainer team. Contact us and tell us what kind of guidance you are looking for.",
    },
    {
        question: "How can I enquire about membership plans?",
        answer:
            "Visit the Membership page to explore available plans, or send us a message using the contact form on this page.",
    },
];

const validationSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, "Please enter at least 2 characters.")
        .max(60, "Name must be under 60 characters.")
        .required("Please enter your name."),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Please enter your email."),
    phone: Yup.string()
        .trim()
        .matches(/^[+]?[\d\s()-]{7,18}$/, "Enter a valid phone number.")
        .required("Please enter your phone number."),
    subject: Yup.string()
        .required("Please select an enquiry subject."),
    message: Yup.string()
        .trim()
        .min(10, "Message must be at least 10 characters.")
        .max(1000, "Message must be under 1000 characters.")
        .required("Please write your message."),
});

type ContactFormValues = {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
};

export default function ContactPage() {
    const formik = useFormik<ContactFormValues>({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            try {
                const storageKey = "gymfit-contact-enquiries";
                const existing = localStorage.getItem(storageKey);
                const enquiries = existing ? JSON.parse(existing) : [];

                if (!Array.isArray(enquiries)) {
                    throw new Error("Invalid enquiry storage.");
                }

                const newEnquiry = {
                    id: `ENQ-${Date.now()}`,
                    ...values,
                    status: "new",
                    createdAt: new Date().toISOString(),
                };

                localStorage.setItem(
                    storageKey,
                    JSON.stringify([newEnquiry, ...enquiries])
                );

                toast.success("Your enquiry has been saved successfully!");
                resetForm();
            } catch {
                toast.error("Unable to save your enquiry. Please try again.");
            }
        },
    });

    const getError = (field: keyof ContactFormValues) =>
        formik.touched[field] && formik.errors[field]
            ? formik.errors[field]
            : "";

    return (
        <main className="gym-contact-page">

            {/* HERO */}
            <section className="contact-hero">
                <div className="gym-container contact-hero-grid">
                    <motion.div
                        className="contact-hero-content"
                        initial={{ opacity: 0, x: -45 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="contact-eyebrow">
                            <span className="gym-live-dot" />
                            WE WOULD LOVE TO HEAR FROM YOU
                        </span>

                        <h1>
                            LET'S
                            <br />
                            <span>CONNECT.</span>
                            <br />
                            YOUR NEXT
                            <br />
                            MOVE STARTS HERE.
                        </h1>

                        <p>
                            Have a question about membership, training or
                            getting started? Reach out to our team and
                            take the next step in your fitness journey.
                        </p>

                        <div className="contact-hero-actions">
                            <a
                                href="#contact-form"
                                className="gym-button gym-button-primary"
                            >
                                Send an Enquiry <ArrowUpRight size={19} />
                            </a>

                            <Link href="/free-trial" className="contact-text-link">
                                Book a Free Trial <ArrowRight size={18} />
                            </Link>
                        </div>

                        <div className="contact-hero-note">
                            <ShieldCheck size={19} />
                            <span>Your enquiry is saved securely in this demo on this device.</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-hero-visual"
                        initial={{ opacity: 0, x: 45, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                    >
                        <div className="contact-hero-image">
                            <div className="contact-hero-image-overlay" />
                            <div className="contact-hero-image-copy">
                                <span>YOUR FITNESS COMMUNITY</span>
                                <strong>LET'S MAKE IT HAPPEN.</strong>
                            </div>
                        </div>

                        <motion.div
                            className="contact-floating-card"
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <span><MessageCircle size={22} /></span>
                            <div>
                                <strong>WE'RE HERE TO HELP</strong>
                                <small>LET'S TALK FITNESS</small>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* CONTACT INFORMATION */}
            <section className="contact-info-section">
                <div className="gym-container">
                    <div className="contact-section-heading">
                        <span className="contact-eyebrow">GET IN TOUCH</span>
                        <h2>
                            WE'RE JUST
                            <br />
                            <span>A MESSAGE AWAY.</span>
                        </h2>
                        <p>
                            Choose the easiest way to connect with the
                            GYMFIT team.
                        </p>
                    </div>

                    <div className="contact-info-grid">
                        <a
                            href={`tel:${contactDetails.phone.replace(/[^\d+]/g, "")}`}
                            className="contact-info-card"
                        >
                            <span className="contact-info-icon">
                                <Phone size={23} />
                            </span>
                            <span className="contact-info-label">CALL US</span>
                            <strong>{contactDetails.phone}</strong>
                            <small>Speak with our team <ArrowUpRight size={14} /></small>
                        </a>

                        <a
                            href={`mailto:${contactDetails.email}`}
                            className="contact-info-card"
                        >
                            <span className="contact-info-icon">
                                <Mail size={23} />
                            </span>
                            <span className="contact-info-label">EMAIL US</span>
                            <strong>{contactDetails.email}</strong>
                            <small>Send us your questions <ArrowUpRight size={14} /></small>
                        </a>

                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactDetails.mapSearch)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="contact-info-card"
                        >
                            <span className="contact-info-icon">
                                <MapPin size={23} />
                            </span>
                            <span className="contact-info-label">FIND US</span>
                            <strong>Visit GYMFIT</strong>
                            <small>Open map directions <ArrowUpRight size={14} /></small>
                        </a>
                    </div>
                </div>
            </section>

            {/* FORM + HOURS */}
            <section className="contact-form-section" id="contact-form">
                <div className="gym-container contact-form-grid">
                    <div className="contact-form-content">
                        <span className="contact-eyebrow">SEND US A MESSAGE</span>
                        <h2>
                            TELL US
                            <br />
                            <span>WHAT'S ON YOUR MIND.</span>
                        </h2>
                        <p>
                            Fill in the details below and submit your
                            enquiry. This demo stores your message locally
                            in your browser.
                        </p>

                        <div className="contact-form-benefits">
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Membership and pricing questions</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Training and personal coaching enquiries</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>General feedback and support</span>
                            </div>
                        </div>

                        <div className="contact-help-card">
                            <span><Users size={22} /></span>
                            <div>
                                <strong>NOT SURE WHERE TO START?</strong>
                                <p>
                                    Tell us your goal and we will help you
                                    explore the right next step.
                                </p>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        className="contact-form-card"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                    >
                        <div className="contact-form-card-heading">
                            <div>
                                <span>GYMFIT CONTACT</span>
                                <h3>Send an Enquiry</h3>
                            </div>
                            <span className="contact-form-heading-icon">
                                <Send size={21} />
                            </span>
                        </div>

                        <form onSubmit={formik.handleSubmit} noValidate>
                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">Full Name *</label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        placeholder="Your full name"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={getError("name") ? "has-error" : ""}
                                    />
                                    {getError("name") && (
                                        <small className="contact-field-error">{getError("name")}</small>
                                    )}
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-email">Email Address *</label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={getError("email") ? "has-error" : ""}
                                    />
                                    {getError("email") && (
                                        <small className="contact-field-error">{getError("email")}</small>
                                    )}
                                </div>
                            </div>

                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-phone">Phone Number *</label>
                                    <input
                                        id="contact-phone"
                                        name="phone"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        value={formik.values.phone}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={getError("phone") ? "has-error" : ""}
                                    />
                                    {getError("phone") && (
                                        <small className="contact-field-error">{getError("phone")}</small>
                                    )}
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-subject">Enquiry Type *</label>
                                    <select
                                        id="contact-subject"
                                        name="subject"
                                        value={formik.values.subject}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={getError("subject") ? "has-error" : ""}
                                    >
                                        <option value="">Select a subject</option>
                                        <option value="Membership">Membership</option>
                                        <option value="Personal Training">Personal Training</option>
                                        <option value="Group Classes">Group Classes</option>
                                        <option value="Free Trial">Free Trial</option>
                                        <option value="General Enquiry">General Enquiry</option>
                                        <option value="Feedback">Feedback</option>
                                    </select>
                                    {getError("subject") && (
                                        <small className="contact-field-error">{getError("subject")}</small>
                                    )}
                                </div>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-message">Your Message *</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={5}
                                    maxLength={1000}
                                    placeholder="Tell us how we can help..."
                                    value={formik.values.message}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className={getError("message") ? "has-error" : ""}
                                />
                                <div className="contact-message-meta">
                                    {getError("message") ? (
                                        <small className="contact-field-error">{getError("message")}</small>
                                    ) : (
                                        <small>Minimum 10 characters</small>
                                    )}
                                    <small>{formik.values.message.length}/1000</small>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="gym-button gym-button-primary contact-submit-button"
                                disabled={formik.isSubmitting}
                            >
                                {formik.isSubmitting ? "Submitting..." : "Submit Enquiry"}
                                <ArrowUpRight size={19} />
                            </button>

                            <p className="contact-form-disclaimer">
                                <ShieldCheck size={14} />
                                Demo submission only. No email or WhatsApp message is sent.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </section>

            {/* OPENING HOURS */}
            <section className="contact-hours-section">
                <div className="gym-container contact-hours-grid">
                    <div className="contact-hours-content">
                        <span className="contact-eyebrow">PLAN YOUR VISIT</span>
                        <h2>
                            FIND YOUR
                            <br />
                            <span>TIME TO TRAIN.</span>
                        </h2>
                        <p>
                            Check the sample opening schedule below before
                            planning your visit. Update these timings to
                            match your actual gym schedule.
                        </p>

                        <div className="contact-hours-note">
                            <Clock3 size={20} />
                            <span>Opening hours are editable demo content.</span>
                        </div>
                    </div>

                    <div className="contact-hours-card">
                        <div className="contact-hours-card-heading">
                            <span><Clock3 size={20} /></span>
                            <div>
                                <strong>OPENING HOURS</strong>
                                <small>WEEKLY SCHEDULE</small>
                            </div>
                        </div>

                        <div className="contact-hours-list">
                            {openingHours.map((item) => (
                                <div key={item.day}>
                                    <span>{item.day}</span>
                                    <strong>{item.time}</strong>
                                </div>
                            ))}
                        </div>

                        <div className="contact-hours-footer">
                            <Sparkles size={17} />
                            <span>Make time for your health.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAP */}
            <section className="contact-map-section">
                <div className="gym-container">
                    <div className="contact-map-heading">
                        <div>
                            <span className="contact-eyebrow">COME SAY HELLO</span>
                            <h2>
                                FIND YOUR
                                <br />
                                <span>WAY TO GYMFIT.</span>
                            </h2>
                        </div>
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactDetails.mapSearch)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="about-inline-link"
                        >
                            Open Google Maps <ArrowUpRight size={17} />
                        </a>
                    </div>

                    <div className="contact-map-placeholder">
                        <div className="contact-map-decoration">
                            <span className="contact-map-pin">
                                <MapPin size={27} />
                            </span>
                            <strong>YOUR GYMFIT LOCATION</strong>
                            <p>
                                Add your gym's actual address and map
                                location when configuring Website Content.
                            </p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactDetails.mapSearch)}`}
                                target="_blank"
                                rel="noreferrer"
                                className="gym-button gym-button-primary"
                            >
                                Search on Maps <ArrowUpRight size={17} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="contact-faq-section">
                <div className="gym-container">
                    <div className="contact-section-heading">
                        <span className="contact-eyebrow">NEED A QUICK ANSWER?</span>
                        <h2>
                            FREQUENTLY
                            <br />
                            <span>ASKED QUESTIONS.</span>
                        </h2>
                    </div>

                    <div className="contact-faq-list">
                        {faqs.map((faq, index) => (
                            <details className="contact-faq-item" key={faq.question}>
                                <summary>
                                    <span className="contact-faq-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <strong>{faq.question}</strong>
                                    <span className="contact-faq-toggle">+</span>
                                </summary>
                                <p>{faq.answer}</p>
                            </details>
                        ))}
                    </div>

                    <div className="contact-faq-bottom">
                        <span>Still have a question?</span>
                        <Link href="/membership" className="about-inline-link">
                            Explore Membership Plans <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="contact-final-cta">
                <div className="gym-container contact-final-inner">
                    <div>
                        <span className="contact-eyebrow">YOUR NEXT CHAPTER STARTS NOW</span>
                        <h2>
                            READY TO
                            <br />
                            <span>GET STRONGER?</span>
                        </h2>
                        <p>
                            Take the first step. Explore GYMFIT and find
                            a training routine that works for you.
                        </p>
                        <div className="contact-final-actions">
                            <Link
                                href="/free-trial"
                                className="gym-button gym-button-primary"
                            >
                                Book a Free Trial <ArrowUpRight size={19} />
                            </Link>
                            <Link href="/programs" className="contact-text-link">
                                Explore Programs <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    <div className="contact-final-icon">
                        <Dumbbell size={125} strokeWidth={1} />
                    </div>
                </div>
            </section>
        </main>
    );
}
