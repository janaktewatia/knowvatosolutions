import React from "react";

export default function Logo({ className = "w-10 h-10" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="50" fill="var(--primary)" />
      <path
        d="M35 25V75"
        stroke="var(--bg)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M35 50L65 25M35 50L65 75"
        stroke="var(--bg)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
