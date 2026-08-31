import React from "react";

type Props = {
  size?: number;
  className?: string;
  showText?: boolean;
};

export default function SchoolLogo({ size = 48, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block drop-shadow-sm select-none ${className}`}
    >
      <defs>
        {/* Gradients */}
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

        {/* Text Paths for circular seal */}
        <path
          id="gflmnhsTopTextPath"
          d="M 36 120 A 84 84 0 0 1 204 120"
          fill="none"
        />
        <path
          id="gflmnhsBottomTextPath"
          d="M 200 120 A 80 80 0 0 1 40 120"
          fill="none"
        />
      </defs>

      {/* 1. Scalloped 8-Petal Deep Royal Blue Outer Badge */}
      <path
        d="M 120 4 
           C 142 4, 158 14, 172 28 
           C 186 14, 202 4, 224 26 
           C 246 48, 236 64, 222 78 
           C 236 92, 246 108, 224 130 
           C 246 152, 236 168, 222 182 
           C 236 196, 226 212, 204 224 
           C 182 246, 166 236, 152 222 
           C 138 236, 122 246, 100 224 
           C 78 246, 62 236, 48 222 
           C 34 236, 18 226, 6 204 
           C -6 182, 4 166, 18 152 
           C 4 138, -6 122, 16 100 
           C -6 78, 4 62, 18 48 
           C 4 34, 14 18, 36 6 
           C 58 -6, 74 4, 88 18 
           C 102 4, 118 4, 120 4 Z"
        fill="url(#gflmnhsBlueBorder)"
        stroke="#00124D"
        strokeWidth="2"
      />

      {/* Precise 8-lobe Flower Outline */}
      <g fill="url(#gflmnhsBlueBorder)">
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

      {/* 2. White Ring / Circular Frame for School Typography */}
      <circle cx="120" cy="120" r="88" fill="#FFFFFF" stroke="#001880" strokeWidth="2.5" />
      <circle cx="120" cy="120" r="67" fill="#FFFFFF" stroke="#001880" strokeWidth="2.5" />

      {/* 3. Text on Seal Ring */}
      {/* Top Arc: GOV. FELICIANO LEVISTE MEMORIAL NATIONAL HIGH SCHOOL */}
      <text
        fill="#001880"
        fontSize="10.2"
        fontWeight="900"
        fontFamily="sans-serif"
        letterSpacing="0.4"
      >
        <textPath href="#gflmnhsTopTextPath" startOffset="50%" textAnchor="middle">
          GOV. FELICIANO LEVISTE MEMORIAL NATIONAL HIGH SCHOOL
        </textPath>
      </text>

      {/* Bottom Arc: • 1946 • */}
      <text
        fill="#001880"
        fontSize="12.5"
        fontWeight="900"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        <textPath href="#gflmnhsBottomTextPath" startOffset="50%" textAnchor="middle">
          • 1946 •
        </textPath>
      </text>

      {/* 4. Center Scenic Badge */}
      <g clipPath="url(#centerClip)">
        <clipPath id="centerClip">
          <circle cx="120" cy="120" r="66" />
        </clipPath>

        {/* Sky Background */}
        <rect x="50" y="50" width="140" height="140" fill="url(#gflmnhsSky)" />

        {/* Radiant Sun Rays */}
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

        {/* Golden Sun Disk */}
        <circle cx="130" cy="98" r="22" fill="#FACC15" />
        <circle cx="130" cy="98" r="16" fill="#FDE047" />

        {/* Volcano Smoke Plume */}
        <path
          d="M 108 92 
             C 102 82, 106 72, 118 68 
             C 126 65, 140 68, 148 74 
             C 156 80, 148 88, 138 86 
             C 128 84, 122 88, 115 94 Z"
          fill="url(#gflmnhsSmoke)"
          stroke="#475569"
          strokeWidth="1.2"
        />

        {/* Taal Volcano Cone */}
        <path
          d="M 58 122 
             Q 82 120, 102 98 
             L 115 98 
             Q 128 116, 172 124 
             L 172 135 
             L 58 135 Z"
          fill="url(#gflmnhsVolcano)"
          stroke="#1E293B"
          strokeWidth="1.5"
        />
        {/* Crater Rim details */}
        <ellipse cx="108" cy="98" rx="6.5" ry="2.2" fill="#1E293B" />
        <path d="M 103 100 Q 108 108, 113 118" stroke="#2D3748" strokeWidth="1" />
        <path d="M 109 100 Q 115 110, 124 122" stroke="#2D3748" strokeWidth="1" />

        {/* Taal Lake Water (Bottom Half) */}
        <rect x="50" y="122" width="140" height="70" fill="url(#gflmnhsWater)" />

        {/* Water Wave Lines */}
        <g stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.9">
          <path d="M 62 128 Q 70 125, 78 128 T 94 128" />
          <path d="M 72 136 Q 84 133, 96 136 T 120 136" />
          <path d="M 64 144 Q 74 141, 84 144 T 104 144" />
          <path d="M 76 152 Q 88 149, 100 152 T 124 152" />
        </g>
        <g stroke="#0369A1" strokeWidth="1.5" strokeLinecap="round" opacity="0.7">
          <path d="M 130 138 Q 140 135, 150 138" />
          <path d="M 125 146 Q 135 143, 145 146" />
        </g>

        {/* Batangas Sailing Banca / Outrigger Boat */}
        <g id="bancaBoat">
          {/* Main Sail (Dark Navy) */}
          <path
            d="M 148 102 
               Q 166 118, 165 142 
               L 146 142 Z"
            fill="#0F172A"
            stroke="#0284C7"
            strokeWidth="0.8"
          />
          {/* Front Small Jib Sail */}
          <path
            d="M 144 116 
               Q 138 128, 134 141 
               L 144 141 Z"
            fill="#0369A1"
          />
          {/* Mast */}
          <line x1="146" y1="100" x2="146" y2="144" stroke="#0F172A" strokeWidth="1.5" />

          {/* Hull & Outrigger */}
          <path
            d="M 124 140 
               Q 134 146, 156 146 
               L 168 140 
               Q 156 149, 134 149 
               Z"
            fill="#0F172A"
            stroke="#000000"
            strokeWidth="0.8"
          />
          {/* Outrigger Float & Bamboo Arms */}
          <line x1="130" y1="145" x2="152" y2="152" stroke="#E2E8F0" strokeWidth="1.2" />
          <path d="M 122 153 L 158 153" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Lemery, Batangas Ribbon / Pill Banner */}
        <g transform="translate(120, 167)">
          <rect
            x="-44"
            y="-8"
            width="88"
            height="15"
            rx="7.5"
            fill="#FFFFFF"
            stroke="#001880"
            strokeWidth="1.2"
          />
          <text
            x="0"
            y="3.5"
            fill="#001880"
            fontSize="7"
            fontWeight="900"
            fontFamily="sans-serif"
            textAnchor="middle"
            letterSpacing="0.4"
          >
            LEMERY, BATANGAS
          </text>
        </g>
      </g>
    </svg>
  );
}
