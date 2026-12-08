import React from 'react';

export const IndianSpiceArtwork: React.FC<{ index: number; className?: string }> = ({
  index,
  className = 'h-7 w-7',
}) => {
  const kind = index % 8;

  if (kind === 0) {
    // Whole Star Anise
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <g fill="#7A3E1D" stroke="#C88A2B" strokeWidth="1">
          <path d="M18 3L21 13L31 11L23 18L29 28L18 22L7 28L13 18L5 11L15 13Z" />
          <circle cx="18" cy="18" r="3" fill="#C88A2B" />
        </g>
      </svg>
    );
  }

  if (kind === 1) {
    // Dried Kashmiri Red Chilli
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path
          d="M26 7C29 9 27 17 21 23C15 29 8 30 6 28C5 27 7 24 12 21C17 18 21 13 23 8C23.5 6.5 25 6.5 26 7Z"
          fill="#B84226"
          stroke="#6E1D0C"
          strokeWidth="1"
        />
        <path d="M24.5 7.5C26 5 28 4 30 4.5" stroke="#2E5A44" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 2) {
    // Fresh Curry Leaf Sprig
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path d="M6 29C14 21 22 13 30 6" stroke="#2E5A44" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="13" cy="21" rx="4.5" ry="2.2" transform="rotate(-40 13 21)" fill="#3E7C5B" />
        <ellipse cx="19" cy="15" rx="4.5" ry="2.2" transform="rotate(-40 19 15)" fill="#4D966E" />
        <ellipse cx="25" cy="10" rx="3.8" ry="1.8" transform="rotate(-40 25 10)" fill="#3E7C5B" />
        <ellipse cx="18" cy="23" rx="4.2" ry="2" transform="rotate(35 18 23)" fill="#2E5A44" />
        <ellipse cx="24" cy="17" rx="4" ry="1.9" transform="rotate(35 24 17)" fill="#3E7C5B" />
      </svg>
    );
  }

  if (kind === 3) {
    // Green Cardamom Pod
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <ellipse
          cx="18"
          cy="18"
          rx="6.5"
          ry="11"
          transform="rotate(-28 18 18)"
          fill="#7AA06F"
          stroke="#406138"
          strokeWidth="1.2"
        />
        <path d="M13 11L23 25M15 9.5L25 23.5M11 12.5L21 26.5" stroke="#C6D9AC" strokeWidth="0.9" />
      </svg>
    );
  }

  if (kind === 4) {
    // Pampore Saffron Strands
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path d="M8 26C12 19 19 14 28 8" stroke="#C83E2B" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M7 19C14 17 21 19 29 14" stroke="#E0662A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M13 28C16 21 21 15 24 7" stroke="#B82B26" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (kind === 5) {
    // Clove Buds
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <g transform="rotate(-25 18 18)">
          <rect x="16.5" y="14" width="3" height="15" rx="1.5" fill="#4E2A17" />
          <circle cx="18" cy="12" r="3.6" fill="#7A4424" />
          <circle cx="18" cy="9" r="1.4" fill="#C88A2B" />
        </g>
      </svg>
    );
  }

  if (kind === 6) {
    // Roasted Golden Cashew
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path
          d="M24 9C17 7 10 12 10 19C10 25 14 28 18 28C21 28 22 25 19 23C16.5 21.5 16 17 19 15C22 13 26 14 27 12C27.5 10.5 26 9.5 24 9Z"
          fill="#E8C684"
          stroke="#B48135"
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  // Cinnamon Quill
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect
        x="11"
        y="7"
        width="14"
        height="22"
        rx="5"
        transform="rotate(24 18 18)"
        fill="#8A4B26"
        stroke="#4F2811"
        strokeWidth="1.2"
      />
      <circle cx="14" cy="12" r="2.2" fill="#5C2D12" />
      <circle cx="22" cy="10" r="2.2" fill="#5C2D12" />
    </svg>
  );
};
