import { Download } from "lucide-react";
import React from "react";

function AnimatedBorderButton({ children }) {
  return (
    <button
      className="relative bg-transparent border border-[var(--color-border)] text-[var(--color-foreground)]
    hover:border-[var(--color-primary)] transition-all duration-1000 focus:outline-none focus-visible:ring-2
    focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed
    group px-8 py-4 text-lg font-medium rounded-full overflow-visible animated-border 
    "
    >
      <svg
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
        className="absolute left-0 top-0 w-full pointer-events-none h-full "
      >
        <path
          d="M 30,1 A 29,29 0 0 0 1,30 L 1,30 A 29,29 0 0 0 30,59 L 170,59 A"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>

      <span className="relative z-10 flex items-center gap-2 justify-center">
        {children}
      </span>
    </button>
  );
}

export default AnimatedBorderButton;
