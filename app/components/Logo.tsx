import React from "react";

export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Prime X Unique Logo Design */}
      {/* Three slanted "speed" bars forming part of an X */}
      <rect x="20" y="20" width="12" height="60" fill="black" transform="rotate(-45 20 20)" />
      <rect x="35" y="20" width="12" height="45" fill="black" transform="rotate(-45 35 20)" />
      <rect x="50" y="20" width="12" height="30" fill="black" transform="rotate(-45 50 20)" />

      {/* The crossing bar that completes the "X" and looks like a forward motion arrow */}
      <path
        d="M20 70 L80 20 L85 25 L25 75 Z"
        fill="black"
        className="group-hover:fill-gray-400 transition-colors duration-300"
      />

      {/* A small dot or accent for uniqueness */}
      <circle cx="85" cy="20" r="4" fill="#008a7b" />
    </svg>
  );
}
