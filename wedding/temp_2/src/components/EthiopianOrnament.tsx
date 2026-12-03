import React from "react";

interface OrnamentProps {
  className?: string;
}

/**
 * Refined Ethiopian-inspired geometric diamond & crosslet divider
 * drawing softly from traditional hand-embroidered tibeb & tilf motifs.
 */
export function EthiopianDivider({ className = "" }: OrnamentProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C6A15B]/75" />
      <svg
        width="54"
        height="18"
        viewBox="0 0 54 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C6A15B] shrink-0"
      >
        <path
          d="M27 1L32.5 9L27 17L21.5 9L27 1Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M27 4.2L29.8 9L27 13.8L24.2 9L27 4.2Z"
          fill="currentColor"
          fillOpacity="0.28"
        />
        <path
          d="M12 5.5L15.5 9L12 12.5L8.5 9L12 5.5Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M42 5.5L45.5 9L42 12.5L38.5 9L42 5.5Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="3" cy="9" r="1.2" fill="currentColor" />
        <circle cx="51" cy="9" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C6A15B]/75" />
    </div>
  );
}

/**
 * Subtle corner filigree motif for invitation cards and framed portraits.
 */
export function CornerFiligree({
  className = "",
  rotate = 0,
}: {
  className?: string;
  rotate?: 0 | 90 | 180 | 270;
}) {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`text-[#C6A15B]/75 pointer-events-none ${className}`}
    >
      <path d="M2 34V6C2 3.79086 3.79086 2 6 2H34" stroke="currentColor" strokeWidth="1.15" />
      <path d="M7 24V9C7 7.89543 7.89543 7 9 7H24" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.75" />
      <path
        d="M11 11L15.5 12.5L12.5 15.5L11 11Z"
        fill="currentColor"
        fillOpacity="0.55"
      />
      <circle cx="6.5" cy="6.5" r="1.3" fill="currentColor" />
    </svg>
  );
}
