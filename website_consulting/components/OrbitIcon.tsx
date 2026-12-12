import React from 'react';

export const OrbitIcon: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 19 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        className={className}
    >
        <circle cx="10" cy="12" r="5" fill="currentColor" stroke="none" />
        <ellipse cx="10" cy="10.5" rx="8" ry="3" transform="rotate(-40 12 12)" />
    </svg>
);
