import React from "react"
import { cn } from "@/lib/utils"

interface LogoProps extends React.ComponentProps<"svg"> {
    className?: string
}

export function Logo({ className, ...props }: LogoProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            fill="none"
            className={cn("w-8 h-8", className)}
            {...props}
        >
            <defs>
                <linearGradient
                    id="launch-gradient-logo"
                    x1="100"
                    y1="400"
                    x2="400"
                    y2="100"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop offset="0%" stopColor="#2563FF" />
                    <stop offset="100%" stopColor="#60A5FA" />
                </linearGradient>
            </defs>

            {/* Base Layer */}
            <path d="M100 360 L250 430 L400 360 L250 290 Z" fill="#1E40AF" opacity="0.8" />

            {/* Middle Layer */}
            <path d="M100 280 L250 350 L400 280 L250 210 Z" fill="#2563FF" opacity="0.9" />

            {/* Top Layer */}
            <path
                d="M150 150 L300 220 L450 150 L300 80 Z"
                fill="url(#launch-gradient-logo)"
                transform="translate(0, -20) rotate(-5, 250, 250)"
            />
        </svg>
    )
}
