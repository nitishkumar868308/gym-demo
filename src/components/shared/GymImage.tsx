
"use client";

import Image from "next/image";
import { useState } from "react";

interface GymImageProps {
    src: string;
    fallback?: string;
    alt: string;
    className?: string;
    imageClassName?: string;
    priority?: boolean;
    sizes?: string;
}

const DEFAULT_FALLBACK =
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85";

export default function GymImage({
    src,
    fallback = DEFAULT_FALLBACK,
    alt,
    className = "",
    imageClassName = "",
    priority = false,
    sizes = "100vw",
}: GymImageProps) {
    const [imageSrc, setImageSrc] = useState(src || fallback);
    const [failed, setFailed] = useState(false);

    return (
        <div className={`gym-image-wrapper ${className}`}>
            {!failed ? (
                <Image
                    src={imageSrc}
                    alt={alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    quality={90}
                    className={imageClassName}
                    onError={() => {
                        if (imageSrc !== fallback) {
                            setImageSrc(fallback);
                        } else {
                            setFailed(true);
                        }
                    }}
                />
            ) : (
                <div className="gym-image-fallback">
                    <span>GYMFIT</span>
                    <strong>TRAIN. GROW. REPEAT.</strong>
                </div>
            )}
        </div>
    );
}
