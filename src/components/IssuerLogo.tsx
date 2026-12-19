import React from 'react';
import type { IssuerKey } from '../data/certificates';

interface IssuerLogoProps {
  issuer: IssuerKey;
  size?: number;
}

const baseSvg = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true as const,
  focusable: 'false' as const,
});

/**
 * Restrained monochrome geometric emblems for issuing organizations.
 * Uses currentColor so light and dark themes remain uniform and balanced.
 */
export const IssuerLogo: React.FC<IssuerLogoProps> = ({ issuer, size = 18 }) => {
  switch (issuer) {
    case 'jpmorgan':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.6">
          <polygon points="8.5,3 15.5,3 21,8.5 21,15.5 15.5,21 8.5,21 3,15.5 3,8.5" />
          <rect x="9" y="9" width="6" height="6" strokeWidth="1.4" />
        </svg>
      );
    case 'tata':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <ellipse cx="12" cy="12" rx="9" ry="6.5" />
          <path d="M7.5 10h9M12 10v6.2" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9.5 8 15l2.5-4 2.5 4 3-5.5" />
          <path d="M4.5 17.5c4.5 2.5 10.5 2.5 15 0" />
          <polyline points="17.5 16 19.8 17.4 18.4 19.6" />
        </svg>
      );
    case 'anthropic':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5.5 19 10 5l4.5 14" />
          <path d="M7.2 14h5.6" />
          <path d="M15.5 5 19.5 19" />
        </svg>
      );
    case 'ibm':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.7" strokeLinecap="square">
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <line x1="5.5" y1="10" x2="18.5" y2="10" />
          <line x1="5.5" y1="14" x2="18.5" y2="14" />
          <line x1="4" y1="17.5" x2="20" y2="17.5" />
        </svg>
      );
    case 'educative':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="8.2 9.5 11.2 12 8.2 14.5" />
          <line x1="12.5" y1="14.5" x2="16" y2="14.5" />
        </svg>
      );
    case 'deloitte':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5.5 5.5h4.2c3.5 0 6 2.5 6 6.5s-2.5 6.5-6 6.5H5.5V5.5Z" />
          <circle cx="19" cy="17.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'hp':
      return (
        <svg {...baseSvg(size)} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 7v10M9 12h3a2 2 0 0 1 2 2v3" />
        </svg>
      );
  }
};
