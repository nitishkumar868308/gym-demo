
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import {
    ArrowRight,
    Dumbbell,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    Phone,
    UserRound,
    X,
} from "lucide-react";
import {
    loginDemoUser,
    registerDemoMember,
} from "@/lib/auth/demoAuth";

type AuthModalProps = {
    open: boolean;
    onClose: () => void;
    initialTab?: "login" | "signup";
};

const loginSchema = Yup.object({
    identifier: Yup.string().trim().required("Email or phone is required."),
    password: Yup.string().required("Password is required."),
});

const signupSchema = Yup.object({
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
    password: Yup.string()
        .min(6, "Password must be at least 6 characters.")
        .required("Password is required."),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match.")
        .required("Please confirm your password."),
});

export default function AuthModal({
    open,
    onClose,
    initialTab = "login",
}: AuthModalProps) {
    const router = useRouter();
    const [tab, setTab] = useState<"login" | "signup">(initialTab);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const finishLogin = (role: "admin" | "member") => {
        toast.success(role === "admin" ? "Welcome back, Admin!" : "Welcome to GYMFIT!");
        onClose();
        router.push(role === "admin" ? "/admin" : "/member");
    };

    const loginFormik = useFormik({
        initialValues: {
            identifier: "",
            password: "",
        },
        validationSchema: loginSchema,
        onSubmit: (values) => {
            const result = loginDemoUser(
                values.identifier.trim(),
                values.password
            );

            if (!result.success) {
                toast.error(result.message);
                return;
            }

            finishLogin(result.role);
        },
    });

    const signupFormik = useFormik({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
        },
        validationSchema: signupSchema,
        onSubmit: (values, { resetForm }) => {
            const result = registerDemoMember({
                name: values.name,
                email: values.email,
                phone: values.phone,
                password: values.password,
            });

            if (!result.success) {
                toast.error(result.message);
                return;
            }

            resetForm();
            finishLogin("member");
        },
    });

    const loginError = (field: "identifier" | "password") =>
        loginFormik.touched[field] && loginFormik.errors[field];

    const signupError = (
        field: "name" | "email" | "phone" | "password" | "confirmPassword"
    ) => signupFormik.touched[field] && signupFormik.errors[field];

    if (!open) return null;

    return (
        <div
            className="gym-auth-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="gym-auth-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="gym-auth-title"
            >
                <button
                    type="button"
                    className="gym-auth-close"
                    onClick={onClose}
                    aria-label="Close authentication modal"
                >
                    <X size={22} />
                </button>

                <div className="gym-auth-brand">
                    <span><Dumbbell size={24} /></span>
                    <div>
                        <strong>GYMFIT<span>.</span></strong>
                        <small>FITNESS CLUB</small>
                    </div>
                </div>

                <div className="gym-auth-heading">
                    <span className="gym-auth-eyebrow">YOUR FITNESS JOURNEY</span>
                    <h2 id="gym-auth-title">
                        {tab === "login" ? (
                            <>WELCOME <span>BACK.</span></>
                        ) : (
                            <>JOIN THE <span>COMMUNITY.</span></>
                        )}
                    </h2>
                    <p>
                        {tab === "login"
                            ? "Sign in to continue your GYMFIT journey."
                            : "Create your account and take your first step."}
                    </p>
                </div>

                <div className="gym-auth-tabs">
                    <button
                        type="button"
                        className={tab === "login" ? "active" : ""}
                        onClick={() => setTab("login")}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        className={tab === "signup" ? "active" : ""}
                        onClick={() => setTab("signup")}
                    >
                        Sign Up
                    </button>
                </div>

                {tab === "login" ? (
                    <form
                        className="gym-auth-form"
                        onSubmit={loginFormik.handleSubmit}
                        noValidate
                    >
                        <div className="gym-auth-field">
                            <label htmlFor="auth-identifier">Email Address or Phone</label>
                            <div className="gym-auth-input-wrap">
                                <UserRound size={17} />
                                <input
                                    id="auth-identifier"
                                    name="identifier"
                                    placeholder="Enter email or phone"
                                    autoComplete="username"
                                    value={loginFormik.values.identifier}
                                    onChange={loginFormik.handleChange}
                                    onBlur={loginFormik.handleBlur}
                                />
                            </div>
                            {loginError("identifier") && (
                                <small className="gym-auth-error">
                                    {loginFormik.errors.identifier}
                                </small>
                            )}
                        </div>

                        <div className="gym-auth-field">
                            <label htmlFor="auth-password">Password</label>
                            <div className="gym-auth-input-wrap">
                                <LockKeyhole size={17} />
                                <input
                                    id="auth-password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    value={loginFormik.values.password}
                                    onChange={loginFormik.handleChange}
                                    onBlur={loginFormik.handleBlur}
                                />
                                <button
                                    type="button"
                                    className="gym-auth-eye"
                                    onClick={() => setShowPassword((value) => !value)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                            {loginError("password") && (
                                <small className="gym-auth-error">
                                    {loginFormik.errors.password}
                                </small>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="gym-auth-submit"
                            disabled={false}
                        >
                            Login to GYMFIT <ArrowRight size={18} />
                        </button>
                    </form>
                ) : (
                    <form
                        className="gym-auth-form"
                        onSubmit={signupFormik.handleSubmit}
                        noValidate
                    >
                        <div className="gym-auth-field">
                            <label htmlFor="signup-name">Full Name</label>
                            <div className="gym-auth-input-wrap">
                                <UserRound size={17} />
                                <input
                                    id="signup-name"
                                    name="name"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    value={signupFormik.values.name}
                                    onChange={signupFormik.handleChange}
                                    onBlur={signupFormik.handleBlur}
                                />
                            </div>
                            {signupError("name") && (
                                <small className="gym-auth-error">{signupFormik.errors.name}</small>
                            )}
                        </div>

                        <div className="gym-auth-field">
                            <label htmlFor="signup-email">Email Address</label>
                            <div className="gym-auth-input-wrap">
                                <Mail size={17} />
                                <input
                                    id="signup-email"
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    value={signupFormik.values.email}
                                    onChange={signupFormik.handleChange}
                                    onBlur={signupFormik.handleBlur}
                                />
                            </div>
                            {signupError("email") && (
                                <small className="gym-auth-error">{signupFormik.errors.email}</small>
                            )}
                        </div>

                        <div className="gym-auth-field">
                            <label htmlFor="signup-phone">Phone Number</label>
                            <div className="gym-auth-input-wrap">
                                <Phone size={17} />
                                <input
                                    id="signup-phone"
                                    name="phone"
                                    type="tel"
                                    placeholder="+91 98765 43210"
                                    autoComplete="tel"
                                    value={signupFormik.values.phone}
                                    onChange={signupFormik.handleChange}
                                    onBlur={signupFormik.handleBlur}
                                />
                            </div>
                            {signupError("phone") && (
                                <small className="gym-auth-error">{signupFormik.errors.phone}</small>
                            )}
                        </div>

                        <div className="gym-auth-field">
                            <label htmlFor="signup-password">Create Password</label>
                            <div className="gym-auth-input-wrap">
                                <LockKeyhole size={17} />
                                <input
                                    id="signup-password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Minimum 6 characters"
                                    autoComplete="new-password"
                                    value={signupFormik.values.password}
                                    onChange={signupFormik.handleChange}
                                    onBlur={signupFormik.handleBlur}
                                />
                                <button
                                    type="button"
                                    className="gym-auth-eye"
                                    onClick={() => setShowPassword((value) => !value)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                            {signupError("password") && (
                                <small className="gym-auth-error">{signupFormik.errors.password}</small>
                            )}
                        </div>

                        <div className="gym-auth-field">
                            <label htmlFor="signup-confirm">Confirm Password</label>
                            <div className="gym-auth-input-wrap">
                                <LockKeyhole size={17} />
                                <input
                                    id="signup-confirm"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Re-enter your password"
                                    autoComplete="new-password"
                                    value={signupFormik.values.confirmPassword}
                                    onChange={signupFormik.handleChange}
                                    onBlur={signupFormik.handleBlur}
                                />
                                <button
                                    type="button"
                                    className="gym-auth-eye"
                                    onClick={() => setShowConfirmPassword((value) => !value)}
                                    aria-label="Toggle confirm password visibility"
                                >
                                    {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                            {signupError("confirmPassword") && (
                                <small className="gym-auth-error">
                                    {signupFormik.errors.confirmPassword}
                                </small>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="gym-auth-submit"
                            disabled={false}
                        >
                            Create My Account <ArrowRight size={18} />
                        </button>
                    </form>
                )}

                <p className="gym-auth-terms">
                    By continuing, you agree to the GYMFIT demo account experience.
                </p>
            </section>
        </div>
    );
}
