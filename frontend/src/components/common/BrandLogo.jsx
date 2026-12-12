import React from 'react';
import { Link } from 'react-router-dom';

const SIZES = {
  sm: {
    box: 'w-8 h-8 rounded-md',
    text: 'text-xl',
    gap: 'gap-2',
  },
  md: {
    box: 'w-9 h-9 rounded-md',
    text: 'text-[22px]',
    gap: 'gap-2.5',
  },
};

export const BrandLogo = ({ size = 'md', to = '/' }) => {
  const cfg = SIZES[size] || SIZES.md;

  return (
    <Link to={to} className={`inline-flex items-center ${cfg.gap} group select-none`}>
      <span
        className={`${cfg.box} bg-[#131112] border border-[#2D2B2C] flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-[1.03] group-hover:border-[#279AF1]`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1"
          aria-hidden="true"
        >
          {/* Left architectural pillar */}
          <path
            d="M10.5 9V27"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Rising trail crossbar */}
          <path
            d="M10.5 18.5H16.5L24.5 10.5"
            stroke="#279AF1"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Destination beacon node */}
          <circle cx="25.5" cy="9.5" r="2.3" fill="#279AF1" />
          {/* Right architectural pillar */}
          <path
            d="M25.5 16.5V27"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span
        className={`font-display ${cfg.text} font-bold tracking-[-0.04em] text-wine-deep leading-none`}
      >
        Hire<span className="text-brand-azure">Trail</span>
      </span>
    </Link>
  );
};

export default BrandLogo;
