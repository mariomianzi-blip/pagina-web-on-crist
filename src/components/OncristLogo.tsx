import React from 'react';

interface OncristLogoProps {
  className?: string;
  size?: number;
}

export const OncristLogo: React.FC<OncristLogoProps> = ({
  className = '',
  size = 76,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ChristLives official logo"
    >
      {/* Strong red adaptive icon base with subtle dark-red contrast rim */}
      <rect width="88" height="88" rx="22" fill="#D61F26" />
      <rect
        x="1.5"
        y="1.5"
        width="85"
        height="85"
        rx="20.5"
        stroke="#7F1D1D"
        strokeOpacity="0.28"
        strokeWidth="3"
      />
      {/* Crisp white conversation bubble representing live Christian video dialogue */}
      <path
        d="M44 19C29.6406 19 18 29.8842 18 43.3118C18 49.199 20.2389 54.6003 23.9742 58.8103L21.1714 69.6L32.548 65.8442C36.0705 66.9815 39.9301 67.6 44 67.6C58.3594 67.6 70 56.7158 70 43.3118C70 29.8842 58.3594 19 44 19Z"
        fill="#FFFFFF"
      />
      {/* Bold crimson cross centered inside the conversation mark */}
      <path
        d="M44 28.5V57.5M32.25 40.25H55.75"
        stroke="#D61F26"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
};
