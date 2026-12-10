
"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    duration?: number;
}

const directions = {
    up: { y: 45, x: 0 },
    down: { y: -45, x: 0 },
    left: { x: 55, y: 0 },
    right: { x: -55, y: 0 },
    none: { x: 0, y: 0 },
};

export default function Reveal({
    children,
    className = "",
    delay = 0,
    direction = "up",
    duration = 0.75,
}: RevealProps) {
    return (
        <motion.div
            className={className}
            initial={{
                opacity: 0,
                ...directions[direction],
                filter: "blur(8px)",
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                filter: "blur(0px)",
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
