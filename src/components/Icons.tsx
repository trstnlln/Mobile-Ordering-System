import React from "react";

type IconProps = {
  className?: string;
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
};

export const LogoIcon: React.FC<IconProps> = ({ size = 48, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    <defs>
      <radialGradient id="gflmnhsSky" cx="50%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#FFFDE7" />
        <stop offset="35%" stopColor="#FEF08A" />
        <stop offset="70%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#38BDF8" />
      </radialGradient>
      <linearGradient id="gflmnhsBlueBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#001880" />
        <stop offset="50%" stopColor="#0027A8" />
        <stop offset="100%" stopColor="#00156E" />
      </linearGradient>
      <linearGradient id="gflmnhsVolcano" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4D682A" />
        <stop offset="50%" stopColor="#3A531C" />
        <stop offset="100%" stopColor="#253811" />
      </linearGradient>
      <linearGradient id="gflmnhsWater" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <linearGradient id="gflmnhsSmoke" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.95" />
      </linearGradient>
      <path id="iconTopTextPath" d="M 36 120 A 84 84 0 0 1 204 120" fill="none" />
      <path id="iconBottomTextPath" d="M 200 120 A 80 80 0 0 1 40 120" fill="none" />
      <clipPath id="iconCenterClip">
        <circle cx="120" cy="120" r="66" />
      </clipPath>
    </defs>

    {/* 8-Petal Deep Royal Blue Badge */}
    <g fill="url(#gflmnhsBlueBorder)" stroke="#00124D" strokeWidth="2">
      <circle cx="120" cy="38" r="34" />
      <circle cx="178" cy="62" r="34" />
      <circle cx="202" cy="120" r="34" />
      <circle cx="178" cy="178" r="34" />
      <circle cx="120" cy="202" r="34" />
      <circle cx="62" cy="178" r="34" />
      <circle cx="38" cy="120" r="34" />
      <circle cx="62" cy="62" r="34" />
      <circle cx="120" cy="120" r="88" />
    </g>

    {/* White Ring for Text */}
    <circle cx="120" cy="120" r="88" fill="#FFFFFF" stroke="#001880" strokeWidth="2.5" />
    <circle cx="120" cy="120" r="67" fill="#FFFFFF" stroke="#001880" strokeWidth="2.5" />

    {/* School Name Ring */}
    <text fill="#001880" fontSize="10.2" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.4">
      <textPath href="#iconTopTextPath" startOffset="50%" textAnchor="middle">
        GOV. FELICIANO LEVISTE MEMORIAL NATIONAL HIGH SCHOOL
      </textPath>
    </text>
    <text fill="#001880" fontSize="12.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="1">
      <textPath href="#iconBottomTextPath" startOffset="50%" textAnchor="middle">
        • 1946 •
      </textPath>
    </text>

    {/* Center Landscape Badge */}
    <g clipPath="url(#iconCenterClip)">
      <rect x="50" y="50" width="140" height="140" fill="url(#gflmnhsSky)" />
      {/* Sunbeams */}
      <g stroke="#FACC15" strokeWidth="2.5" opacity="0.85">
        <line x1="120" y1="100" x2="120" y2="55" />
        <line x1="120" y1="100" x2="135" y2="58" />
        <line x1="120" y1="100" x2="150" y2="65" />
        <line x1="120" y1="100" x2="162" y2="76" />
        <line x1="120" y1="100" x2="170" y2="90" />
        <line x1="120" y1="100" x2="175" y2="105" />
        <line x1="120" y1="100" x2="105" y2="58" />
        <line x1="120" y1="100" x2="90" y2="65" />
        <line x1="120" y1="100" x2="78" y2="76" />
        <line x1="120" y1="100" x2="70" y2="90" />
        <line x1="120" y1="100" x2="65" y2="105" />
      </g>
      {/* Sun */}
      <circle cx="130" cy="98" r="22" fill="#FACC15" />
      <circle cx="130" cy="98" r="16" fill="#FDE047" />

      {/* Smoke Plume */}
      <path
        d="M 108 92 C 102 82, 106 72, 118 68 C 126 65, 140 68, 148 74 C 156 80, 148 88, 138 86 C 128 84, 122 88, 115 94 Z"
        fill="url(#gflmnhsSmoke)"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* Taal Volcano */}
      <path
        d="M 58 122 Q 82 120, 102 98 L 115 98 Q 128 116, 172 124 L 172 135 L 58 135 Z"
        fill="url(#gflmnhsVolcano)"
        stroke="#1E293B"
        strokeWidth="1.5"
      />
      <ellipse cx="108" cy="98" rx="6.5" ry="2.2" fill="#1E293B" />

      {/* Taal Lake */}
      <rect x="50" y="122" width="140" height="70" fill="url(#gflmnhsWater)" />
      <g stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.9">
        <path d="M 62 128 Q 70 125, 78 128 T 94 128" />
        <path d="M 72 136 Q 84 133, 96 136 T 120 136" />
        <path d="M 64 144 Q 74 141, 84 144 T 104 144" />
        <path d="M 76 152 Q 88 149, 100 152 T 124 152" />
      </g>

      {/* Sailing Banca */}
      <g>
        <path d="M 148 102 Q 166 118, 165 142 L 146 142 Z" fill="#0F172A" stroke="#0284C7" strokeWidth="0.8" />
        <path d="M 144 116 Q 138 128, 134 141 L 144 141 Z" fill="#0369A1" />
        <line x1="146" y1="100" x2="146" y2="144" stroke="#0F172A" strokeWidth="1.5" />
        <path d="M 124 140 Q 134 146, 156 146 L 168 140 Q 156 149, 134 149 Z" fill="#0F172A" />
        <line x1="130" y1="145" x2="152" y2="152" stroke="#E2E8F0" strokeWidth="1.2" />
        <path d="M 122 153 L 158 153" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Lemery, Batangas Pill */}
      <g transform="translate(120, 167)">
        <rect x="-44" y="-8" width="88" height="15" rx="7.5" fill="#FFFFFF" stroke="#001880" strokeWidth="1.2" />
        <text x="0" y="3.5" fill="#001880" fontSize="7" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.4">
          LEMERY, BATANGAS
        </text>
      </g>
    </g>
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export const BellIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export const ShoppingBagIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export const HeartIcon: React.FC<IconProps & { filled?: boolean }> = ({ size = 20, color = "currentColor", filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? (color === "currentColor" ? "#EF4444" : color) : "none"} stroke={color === "currentColor" && filled ? "#EF4444" : color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ size = 20, color = "#10B981" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

export const UtensilsIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
    <path d="M15 11v11" />
    <path d="M5 2v10a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V2" />
    <path d="M7 14v8" />
  </svg>
);

export const QRIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </svg>
);

export const AlertCircleIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z" />
  </svg>
);

export const WalletIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
  </svg>
);

export const LayersIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

export const TrendingUpIcon: React.FC<IconProps> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);
