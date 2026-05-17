import React from "react";

/**
 * A modern, theme-aware SVG logo for Knowvato Solution.
 * Uses 'currentColor' so it adapts to the surrounding text color or theme.
 */
const Logo = ({ className = "h-10 w-auto" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 300 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="logoTitle"
    >
      <title id="logoTitle">Knowvato Solution Logo</title>
      {/* Abstract geometric symbol */}
      <path
        d="M20 40L40 15L60 40H20Z"
        fill="currentColor"
        className="text-indigo-600"
      />
      <circle
        cx="40"
        cy="15"
        r="8"
        fill="currentColor"
        className="text-indigo-400"
      />

      {/* Brand Name */}
      <text
        x="80"
        y="42"
        fill="currentColor"
        className="text-gray-900 font-bold text-3xl"
        style={{ fontFamily: "Inter, sans-serif", fontWeight: 800 }}
      >
        KNOWVATO
      </text>
    </svg>
  );
};

export default Logo;
