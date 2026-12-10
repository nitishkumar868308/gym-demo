
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    loading?: boolean;
    variant?: "primary" | "secondary" | "outline" | "danger";
}

export default function Button({
    children,
    loading = false,
    variant = "primary",
    className = "",
    disabled,
    ...props
}: ButtonProps) {
    const variants = {
        primary:
            "bg-[#C6FF42] text-[#171A19] hover:bg-[#b5ed32]",
        secondary:
            "theme-surface-secondary theme-text hover:opacity-80",
        outline:
            "border theme-border theme-text hover:opacity-80",
        danger:
            "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button
            {...props}
            disabled={disabled || loading}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
        >
            {loading && (
                <LoaderCircle size={17} className="animate-spin" />
            )}
            {children}
        </button>
    );
}
