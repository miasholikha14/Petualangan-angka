import React, { useState } from 'react';
import { ObjectKind } from '../types';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackEmoji = '123',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackEmoji?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-200 via-yellow-100 to-emerald-200 text-sky-900 font-display font-bold ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-3xl tracking-tight">{fallbackEmoji}</span>
        <span className="text-xs font-body mt-1 px-2 text-center opacity-80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function CountingIcon({
  kind,
  size = 24,
  color,
}: {
  kind: ObjectKind;
  size?: number;
  color?: string;
}) {
  switch (kind) {
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 9C18 5.5 21 3 24 3" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M19 8C21 4.5 26 4.5 27 8C24 10 21 10 19 8Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" />
          <path
            d="M18 11C13 9 7 12.5 7 19.5C7 26.5 12 32 16 32C17.2 32 17.6 31.3 18 31.3C18.4 31.3 18.8 32 20 32C24 32 29 26.5 29 19.5C29 12.5 23 9 18 11Z"
            fill={color || '#ef4444'}
            stroke="#b91c1c"
            strokeWidth="1.8"
          />
          <ellipse cx="12.5" cy="17" rx="2.3" ry="3.8" transform="rotate(-18 12.5 17)" fill="#fca5a5" opacity="0.8" />
        </svg>
      );
    case 'orange':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="19.5" r="12" fill={color || '#fb923c'} stroke="#c2410c" strokeWidth="1.8" />
          <path d="M18 8C19.5 4.5 24 4.5 25 7.5C22.5 9.5 19.5 9.5 18 8Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" />
          <circle cx="13.5" cy="15" r="2.6" fill="#fed7aa" opacity="0.85" />
          <circle cx="22" cy="22" r="1" fill="#ea580c" opacity="0.55" />
          <circle cx="17" cy="25" r="1" fill="#ea580c" opacity="0.55" />
        </svg>
      );
    case 'banana':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M25 6C27 14 23 26 9 29C7 29.5 6 27 8 25.5C16.5 22 21 15 21 7C21 5 24.5 4 25 6Z"
            fill={color || '#facc15'}
            stroke="#a16207"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M21 7L24 5" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'ball':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill={color || '#38bdf8'} stroke="#0369a1" strokeWidth="1.8" />
          <path d="M9 11C13 15 23 15 27 11" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M18 5C14 12 14 24 18 31" stroke="#facc15" strokeWidth="3.2" />
          <circle cx="13" cy="13" r="2" fill="#ffffff" opacity="0.7" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <ellipse cx="11" cy="14" rx="7" ry="6" transform="rotate(-18 11 14)" fill={color || '#a855f7'} stroke="#6b21a8" strokeWidth="1.6" />
          <ellipse cx="25" cy="14" rx="7" ry="6" transform="rotate(18 25 14)" fill={color || '#a855f7'} stroke="#6b21a8" strokeWidth="1.6" />
          <ellipse cx="12" cy="23" rx="5.5" ry="4.5" transform="rotate(18 12 23)" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
          <ellipse cx="24" cy="23" rx="5.5" ry="4.5" transform="rotate(-18 24 23)" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
          <rect x="16" y="10" width="4" height="17" rx="2" fill="#334155" />
          <path d="M16.5 10L13 5M19.5 10L23 5" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10.5" cy="13.5" r="2" fill="#fde047" />
          <circle cx="25.5" cy="13.5" r="2" fill="#fde047" />
        </svg>
      );
    case 'balloon':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 26C16 29 20 31 18 34" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="18" cy="14.5" rx="9.5" ry="11" fill={color || '#f472b6'} stroke="#be185d" strokeWidth="1.7" />
          <path d="M16 25L18 27L20 25Z" fill="#be185d" />
          <ellipse cx="14.5" cy="10.5" rx="2.2" ry="3.6" transform="rotate(-18 14.5 10.5)" fill="#ffffff" opacity="0.7" />
        </svg>
      );
    case 'car':
      return (
        <svg width={size} height={size} viewBox="0 0 40 30" fill="none" aria-hidden="true">
          <path d="M9 15L13 7H27L31 15H9Z" fill={color || '#ef4444'} stroke="#7f1d1d" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M14.5 9.5H20V14H12L14.5 9.5Z" fill="#bae6fd" />
          <path d="M21.5 9.5H25.5L28 14H21.5V9.5Z" fill="#bae6fd" />
          <rect x="4" y="14" width="32" height="9.5" rx="4.5" fill={color || '#ef4444'} stroke="#7f1d1d" strokeWidth="1.7" />
          <circle cx="11.5" cy="24" r="4.2" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="11.5" cy="24" r="1.7" fill="#cbd5e1" />
          <circle cx="28.5" cy="24" r="4.2" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="28.5" cy="24" r="1.7" fill="#cbd5e1" />
          <circle cx="33.5" cy="18" r="1.8" fill="#fef08a" />
        </svg>
      );
    case 'pencil':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <g transform="rotate(-35 18 18)">
            <rect x="5" y="14" width="20" height="8" rx="1.5" fill={color || '#facc15'} stroke="#a16207" strokeWidth="1.6" />
            <rect x="4" y="14" width="5" height="8" rx="1.5" fill="#fb7185" stroke="#be123c" strokeWidth="1.5" />
            <path d="M25 14L32 18L25 22Z" fill="#fde68a" stroke="#a16207" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M29.6 16.6L32 18L29.6 19.4Z" fill="#1e293b" />
          </g>
        </svg>
      );
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="7" y="6" width="22" height="24" rx="3" fill={color || '#3b82f6'} stroke="#1d4ed8" strokeWidth="1.8" />
          <rect x="7" y="6" width="5.5" height="24" rx="2" fill="#1d4ed8" />
          <rect x="15" y="11" width="10" height="5" rx="1.5" fill="#fef08a" />
          <path d="M15 20H25M15 23.5H22" stroke="#dbeafe" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'block':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="26" height="26" rx="6" fill={color || '#10b981'} stroke="#047857" strokeWidth="2" />
          <rect x="9" y="9" width="18" height="18" rx="3" fill="#ecfdf5" opacity="0.28" />
          <circle cx="18" cy="18" r="5" fill="#fef08a" />
        </svg>
      );
    case 'star':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M18 4L22.2 12.6L31.6 14L24.8 20.6L26.4 30L18 25.5L9.6 30L11.2 20.6L4.4 14L13.8 12.6L18 4Z"
            fill={color || '#facc15'}
            stroke="#ca8a04"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="16.5" r="1.5" fill="#78350f" />
          <circle cx="21.5" cy="16.5" r="1.5" fill="#78350f" />
          <path d="M15.5 20.5C16.8 21.8 19.2 21.8 20.5 20.5" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function NumberLogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="48" height="48" rx="16" fill="#0ea5e9" stroke="#0369a1" strokeWidth="3" />
      <rect x="9" y="9" width="38" height="18" rx="10" fill="#38bdf8" opacity="0.55" />
      <text
        x="15"
        y="34"
        fill="#fef08a"
        fontFamily="Fredoka, sans-serif"
        fontWeight="700"
        fontSize="24"
      >
        1
      </text>
      <text
        x="26"
        y="39"
        fill="#ffffff"
        fontFamily="Fredoka, sans-serif"
        fontWeight="700"
        fontSize="21"
      >
        2
      </text>
      <text
        x="36"
        y="31"
        fill="#fde68a"
        fontFamily="Fredoka, sans-serif"
        fontWeight="700"
        fontSize="16"
      >
        3
      </text>
      <circle cx="43" cy="13" r="3" fill="#facc15" />
    </svg>
  );
}

export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;
  const pieces = [
    { left: '6%', color: '#facc15', delay: '0s', size: 12 },
    { left: '14%', color: '#38bdf8', delay: '0.1s', size: 10 },
    { left: '22%', color: '#fb7185', delay: '0.05s', size: 14 },
    { left: '31%', color: '#34d399', delay: '0.18s', size: 11 },
    { left: '40%', color: '#a78bfa', delay: '0.02s', size: 13 },
    { left: '49%', color: '#fb923c', delay: '0.14s', size: 12 },
    { left: '58%', color: '#facc15', delay: '0.08s', size: 10 },
    { left: '67%', color: '#38bdf8', delay: '0.22s', size: 13 },
    { left: '76%', color: '#f472b6', delay: '0.04s', size: 12 },
    { left: '84%', color: '#4ade80', delay: '0.16s', size: 11 },
    { left: '92%', color: '#fb923c', delay: '0.12s', size: 13 },
    { left: '27%', color: '#facc15', delay: '0.25s', size: 9 },
    { left: '63%', color: '#c084fc', delay: '0.27s', size: 11 },
    { left: '79%', color: '#34d399', delay: '0.2s', size: 10 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          className="absolute top-0 rounded-sm"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.65,
            backgroundColor: p.color,
            animation: `confettiFall 1.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${p.delay} both`,
          }}
        />
      ))}
    </div>
  );
}
