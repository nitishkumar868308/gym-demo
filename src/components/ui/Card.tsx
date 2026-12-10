
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export default function Card({
    children,
    className = "",
    ...props
}: CardProps) {
    return (
        <div
            {...props}
            className={`theme-card rounded-2xl p-5 ${className}`}
        >
            {children}
        </div>
    );
}
