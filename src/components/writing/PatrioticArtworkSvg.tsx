import React, { useId } from 'react';

export type PatrioticArtworkType = 'gerb' | 'bayroq';

export const GERB_TOTAL_STEPS = 8;
export const BAYROQ_TOTAL_STEPS = 6;

interface PatrioticArtworkSvgProps {
  type: PatrioticArtworkType;
  filledSteps: number;
  className?: string;
}

/**
 * Progressive multi-segment Coat of Arms (Gerb) & Flag (Bayroq) of Uzbekistan.
 * Starts completely colorless (sketch outline) and fills stage-by-stage with color
 * as math problems are solved accurately.
 */
export const PatrioticArtworkSvg: React.FC<PatrioticArtworkSvgProps> = ({
  type,
  filledSteps,
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');

  if (type === 'bayroq') {
    const s1 = filledSteps >= 1; // Flagpole & golden finial
    const s2 = filledSteps >= 2; // Top azure blue stripe
    const s3 = filledSteps >= 3; // First red border line
    const s4 = filledSteps >= 4; // Center white stripe
    const s5 = filledSteps >= 5; // Second red border line & bottom green stripe
    const s6 = filledSteps >= 6; // White crescent & 12 stars

    const poleGradId = `${uid}-pole`;
    const blueGradId = `${uid}-blue`;
    const greenGradId = `${uid}-green`;

    return (
      <svg
        viewBox="0 0 320 220"
        className={className}
        role="img"
        aria-label="O'zbekiston Bayrog'i"
      >
        <defs>
          <linearGradient id={poleGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id={blueGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0099B5" />
            <stop offset="60%" stopColor="#00A8C6" />
            <stop offset="100%" stopColor="#0089A3" />
          </linearGradient>
          <linearGradient id={greenGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1EB53A" />
            <stop offset="60%" stopColor="#22C540" />
            <stop offset="100%" stopColor="#189B30" />
          </linearGradient>
        </defs>

        {/* Soft sky stage backdrop glow when finished */}
        {s6 && (
          <circle
            cx="176"
            cy="104"
            r="96"
            fill="#E0F2FE"
            opacity="0.55"
            className="transition-opacity duration-500"
          />
        )}

        {/* Step 2: Top Azure Blue Stripe */}
        <path
          d="M 48 36 Q 112 24, 174 36 T 292 36 L 292 80 Q 230 92, 174 80 T 48 80 Z"
          fill={s2 ? `url(#${blueGradId})` : '#F1F5F9'}
          stroke={s2 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2"
          className="transition-all duration-500"
        />

        {/* Step 3: Upper Red Fimbriation Line */}
        <path
          d="M 48 80 Q 112 68, 174 80 T 292 80 L 292 87 Q 230 99, 174 87 T 48 87 Z"
          fill={s3 ? '#CE1126' : '#E2E8F0'}
          stroke={s3 ? '#B91C1C' : '#94A3B8'}
          strokeWidth="1.2"
          className="transition-all duration-500"
        />

        {/* Step 4: Middle White Stripe */}
        <path
          d="M 48 87 Q 112 75, 174 87 T 292 87 L 292 131 Q 230 143, 174 131 T 48 131 Z"
          fill={s4 ? '#FFFFFF' : '#F8FAFC'}
          stroke={s4 ? '#CBD5E1' : '#94A3B8'}
          strokeWidth="1.8"
          className="transition-all duration-500"
        />

        {/* Step 5: Lower Red Line & Bottom Green Stripe */}
        <path
          d="M 48 131 Q 112 119, 174 131 T 292 131 L 292 138 Q 230 150, 174 138 T 48 138 Z"
          fill={s5 ? '#CE1126' : '#E2E8F0'}
          stroke={s5 ? '#B91C1C' : '#94A3B8'}
          strokeWidth="1.2"
          className="transition-all duration-500"
        />
        <path
          d="M 48 138 Q 112 126, 174 138 T 292 138 L 292 182 Q 230 194, 174 182 T 48 182 Z"
          fill={s5 ? `url(#${greenGradId})` : '#F1F5F9'}
          stroke={s5 ? '#15803D' : '#94A3B8'}
          strokeWidth="2"
          className="transition-all duration-500"
        />

        {/* Step 6: White Crescent Moon & 12 Stars inside Blue Stripe */}
        <g className="transition-all duration-500">
          {/* Crescent Moon */}
          <path
            d="M 79 44 A 13 13 0 1 0 79 70 A 10.5 10.5 0 1 1 79 44 Z"
            fill={s6 ? '#FFFFFF' : '#E2E8F0'}
            stroke={s6 ? '#FFFFFF' : '#94A3B8'}
            strokeWidth={s6 ? '0.6' : '1.4'}
          />

          {/* 12 Stars arranged in 3-4-5 pattern (classic Uzbek flag layout) */}
          {[
            [115, 45], [128, 45], [141, 45],
            [102, 56], [115, 56], [128, 56], [141, 56],
            [89, 67], [102, 67], [115, 67], [128, 67], [141, 67],
          ].map(([cx, cy], idx) => (
            <polygon
              key={idx}
              points={`${cx},${cy - 3.6} ${cx + 1.1},${cy - 1.1} ${cx + 3.6},${cy - 1.1} ${cx + 1.6},${cy + 0.6} ${cx + 2.3},${cy + 3.2} ${cx},${cy + 1.7} ${cx - 2.3},${cy + 3.2} ${cx - 1.6},${cy + 0.6} ${cx - 3.6},${cy - 1.1} ${cx - 1.1},${cy - 1.1}`}
              fill={s6 ? '#FFFFFF' : '#E2E8F0'}
              stroke={s6 ? '#FFFFFF' : '#94A3B8'}
              strokeWidth={s6 ? '0.4' : '0.9'}
            />
          ))}
        </g>

        {/* Step 1: Golden Flagpole & Finial */}
        <g className="transition-all duration-500">
          <rect
            x="40"
            y="26"
            width="9"
            height="178"
            rx="4.5"
            fill={s1 ? `url(#${poleGradId})` : '#E2E8F0'}
            stroke={s1 ? '#B45309' : '#94A3B8'}
            strokeWidth="2"
          />
          <circle
            cx="44.5"
            cy="22"
            r="8"
            fill={s1 ? '#FACC15' : '#F1F5F9'}
            stroke={s1 ? '#B45309' : '#94A3B8'}
            strokeWidth="2"
          />
          <rect
            x="28"
            y="201"
            width="33"
            height="8"
            rx="4"
            fill={s1 ? '#D97706' : '#CBD5E1'}
            stroke={s1 ? '#92400E' : '#94A3B8'}
            strokeWidth="1.5"
          />
        </g>
      </svg>
    );
  }

  // O'zbekiston Gerbi (8 progressive steps)
  const s1 = filledSteps >= 1;
  const s2 = filledSteps >= 2;
  const s3 = filledSteps >= 3;
  const s4 = filledSteps >= 4;
  const s5 = filledSteps >= 5;
  const s6 = filledSteps >= 6;
  const s7 = filledSteps >= 7;
  const s8 = filledSteps >= 8;

  const goldId = `${uid}-gerbGold`;
  const skyId = `${uid}-gerbSky`;
  const sunId = `${uid}-gerbSun`;
  const valleyId = `${uid}-gerbValley`;
  const clipId = `${uid}-innerClip`;

  return (
    <svg
      viewBox="0 0 260 260"
      className={className}
      role="img"
      aria-label="O'zbekiston Gerbi"
    >
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id={sunId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={valleyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="130" cy="130" r="70" />
        </clipPath>
      </defs>

      {/* Step 1: Outer Golden Medallion Halo */}
      <circle
        cx="130"
        cy="130"
        r="112"
        fill={s1 ? '#FEF9C3' : '#F8FAFC'}
        stroke={s1 ? '#D97706' : '#94A3B8'}
        strokeWidth="3.5"
        className="transition-all duration-500"
      />
      <circle
        cx="130"
        cy="130"
        r="72"
        fill={s4 ? `url(#${skyId})` : '#F1F5F9'}
        stroke={s1 ? '#B45309' : '#94A3B8'}
        strokeWidth="3"
        className="transition-all duration-500"
      />

      {/* Inner Landscape (clipped inside medallion circle) */}
      <g clipPath={`url(#${clipId})`}>
        {/* Step 4: Rising Golden Sun + Rays */}
        <g className="transition-all duration-500">
          {[-55, -35, -18, 0, 18, 35, 55].map((angle, i) => (
            <line
              key={i}
              x1="130"
              y1="172"
              x2={130 + Math.sin((angle * Math.PI) / 180) * 95}
              y2={172 - Math.cos((angle * Math.PI) / 180) * 95}
              stroke={s4 ? '#FACC15' : '#CBD5E1'}
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          <circle
            cx="130"
            cy="172"
            r="26"
            fill={s4 ? `url(#${sunId})` : '#E2E8F0'}
            stroke={s4 ? '#D97706' : '#94A3B8'}
            strokeWidth="2"
          />
        </g>

        {/* Step 6: Snow-Capped Mountains */}
        <g className="transition-all duration-500">
          <polygon
            points="58,158 98,108 138,158"
            fill={s6 ? '#64748B' : '#E2E8F0'}
            stroke={s6 ? '#475569' : '#94A3B8'}
            strokeWidth="1.8"
          />
          <polygon
            points="122,158 164,104 205,158"
            fill={s6 ? '#64748B' : '#E2E8F0'}
            stroke={s6 ? '#475569' : '#94A3B8'}
            strokeWidth="1.8"
          />
          <polygon
            points="90,158 130,98 170,158"
            fill={s6 ? '#94A3B8' : '#CBD5E1'}
            stroke={s6 ? '#475569' : '#94A3B8'}
            strokeWidth="1.8"
          />
          <polygon
            points="98,108 86,123 98,120 110,123"
            fill={s6 ? '#FFFFFF' : '#F8FAFC'}
          />
          <polygon
            points="164,104 152,120 164,117 176,120"
            fill={s6 ? '#FFFFFF' : '#F8FAFC'}
          />
          <polygon
            points="130,98 117,117 130,113 143,117"
            fill={s6 ? '#FFFFFF' : '#F8FAFC'}
          />
        </g>

        {/* Step 5: Green Valley & Two Winding Blue Rivers */}
        <g className="transition-all duration-500">
          <path
            d="M 55 154 Q 130 144, 205 154 L 205 205 L 55 205 Z"
            fill={s5 ? `url(#${valleyId})` : '#E2E8F0'}
            stroke={s5 ? '#15803D' : '#94A3B8'}
            strokeWidth="1.8"
          />
          <path
            d="M 102 154 Q 114 170, 122 198"
            fill="none"
            stroke={s5 ? '#0EA5E9' : '#94A3B8'}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M 158 154 Q 146 170, 138 198"
            fill="none"
            stroke={s5 ? '#0EA5E9' : '#94A3B8'}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Step 2: Left Golden Wheat Wreath */}
      <g className="transition-all duration-500">
        <path
          d="M 118 228 C 60 218, 28 164, 34 108 C 38 72, 62 44, 88 32"
          fill="none"
          stroke={s2 ? '#D97706' : '#94A3B8'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {[
          [42, 168, -32],
          [34, 146, -20],
          [33, 122, -8],
          [37, 98, 8],
          [47, 75, 24],
          [63, 55, 38],
        ].map(([x, y, rot], idx) => (
          <g key={idx} transform={`translate(${x}, ${y}) rotate(${rot})`}>
            <ellipse
              cx="-7"
              cy="0"
              rx="6"
              ry="11"
              fill={s2 ? `url(#${goldId})` : '#E2E8F0'}
              stroke={s2 ? '#B45309' : '#94A3B8'}
              strokeWidth="1.6"
            />
            <ellipse
              cx="7"
              cy="-4"
              rx="5.5"
              ry="10"
              fill={s2 ? `url(#${goldId})` : '#E2E8F0'}
              stroke={s2 ? '#B45309' : '#94A3B8'}
              strokeWidth="1.6"
            />
          </g>
        ))}
      </g>

      {/* Step 3: Right Cotton Bolls & Green Leaves Wreath */}
      <g className="transition-all duration-500">
        <path
          d="M 142 228 C 200 218, 232 164, 226 108 C 222 72, 198 44, 172 32"
          fill="none"
          stroke={s3 ? '#15803D' : '#94A3B8'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {[
          [214, 168],
          [222, 142],
          [223, 116],
          [215, 90],
          [198, 66],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            {/* Green leaves behind cotton */}
            <ellipse
              cx={cx + 6}
              cy={cy + 6}
              rx="9"
              ry="5"
              transform={`rotate(-25 ${cx + 6} ${cy + 6})`}
              fill={s3 ? '#22C55E' : '#CBD5E1'}
              stroke={s3 ? '#15803D' : '#94A3B8'}
              strokeWidth="1.4"
            />
            <ellipse
              cx={cx - 8}
              cy={cy + 5}
              rx="9"
              ry="5"
              transform={`rotate(25 ${cx - 8} ${cy + 5})`}
              fill={s3 ? '#22C55E' : '#CBD5E1'}
              stroke={s3 ? '#15803D' : '#94A3B8'}
              strokeWidth="1.4"
            />
            {/* Fluffy white cotton boll */}
            <circle
              cx={cx}
              cy={cy - 3}
              r="7"
              fill={s3 ? '#FFFFFF' : '#F1F5F9'}
              stroke={s3 ? '#94A3B8' : '#94A3B8'}
              strokeWidth="1.4"
            />
            <circle
              cx={cx - 5}
              cy={cy + 2}
              r="6"
              fill={s3 ? '#FFFFFF' : '#F1F5F9'}
              stroke={s3 ? '#94A3B8' : '#94A3B8'}
              strokeWidth="1.4"
            />
            <circle
              cx={cx + 5}
              cy={cy + 2}
              r="6"
              fill={s3 ? '#FFFFFF' : '#F1F5F9'}
              stroke={s3 ? '#94A3B8' : '#94A3B8'}
              strokeWidth="1.4"
            />
          </g>
        ))}
      </g>

      {/* Step 7: Central Silver Humo Bird */}
      <g className="transition-all duration-500">
        {/* Outstretched Left Wing */}
        <path
          d="M 128 134 C 108 116, 76 112, 62 128 C 72 136, 86 142, 102 146 C 88 150, 76 156, 70 166 C 88 164, 108 156, 126 148 Z"
          fill={s7 ? '#FFFFFF' : '#E2E8F0'}
          stroke={s7 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Outstretched Right Wing */}
        <path
          d="M 132 134 C 152 116, 184 112, 198 128 C 188 136, 174 142, 158 146 C 172 150, 184 156, 190 166 C 172 164, 152 156, 134 148 Z"
          fill={s7 ? '#FFFFFF' : '#E2E8F0'}
          stroke={s7 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Humo Tail Feathers */}
        <path
          d="M 122 150 L 112 184 L 130 176 L 148 184 L 138 150 Z"
          fill={s7 ? '#E0F2FE' : '#CBD5E1'}
          stroke={s7 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Humo Body & Crowned Head */}
        <ellipse
          cx="130"
          cy="138"
          rx="10"
          ry="17"
          fill={s7 ? '#F8FAFC' : '#E2E8F0'}
          stroke={s7 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2.2"
        />
        <circle
          cx="130"
          cy="118"
          r="7.5"
          fill={s7 ? '#FFFFFF' : '#E2E8F0'}
          stroke={s7 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2"
        />
        <path
          d="M 127 110 L 130 101 L 133 110"
          fill="none"
          stroke={s7 ? '#F59E0B' : '#94A3B8'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <polygon
          points="136,117 143,119 136,121"
          fill={s7 ? '#F59E0B' : '#94A3B8'}
        />
      </g>

      {/* Step 8: Top 8-Pointed Rub el Hizb Star + Crescent + Bottom National Ribbon */}
      <g className="transition-all duration-500">
        {/* Top 8-pointed star (two rotated squares) */}
        <rect
          x="114"
          y="16"
          width="32"
          height="32"
          rx="3"
          fill={s8 ? '#0099B5' : '#E2E8F0'}
          stroke={s8 ? '#FACC15' : '#94A3B8'}
          strokeWidth="2.2"
        />
        <rect
          x="114"
          y="16"
          width="32"
          height="32"
          rx="3"
          transform="rotate(45 130 32)"
          fill={s8 ? '#0099B5' : '#E2E8F0'}
          stroke={s8 ? '#FACC15' : '#94A3B8'}
          strokeWidth="2.2"
        />
        {/* Golden Crescent & Star inside */}
        <path
          d="M 131 23 A 8.5 8.5 0 1 0 131 41 A 6.8 6.8 0 1 1 131 23 Z"
          fill={s8 ? '#FDE047' : '#CBD5E1'}
        />
        <circle cx="135" cy="32" r="3" fill={s8 ? '#FDE047' : '#CBD5E1'} />

        {/* Bottom Flag-Colored Ribbon Band */}
        <path
          d="M 68 206 Q 130 228, 192 206 L 186 232 Q 130 250, 74 232 Z"
          fill={s8 ? '#0099B5' : '#E2E8F0'}
          stroke={s8 ? '#0284C7' : '#94A3B8'}
          strokeWidth="2"
        />
        <path
          d="M 71 216 Q 130 236, 189 216"
          fill="none"
          stroke={s8 ? '#FFFFFF' : '#CBD5E1'}
          strokeWidth="5"
        />
        <path
          d="M 73 224 Q 130 243, 187 224"
          fill="none"
          stroke={s8 ? '#1EB53A' : '#CBD5E1'}
          strokeWidth="5"
        />
        {/* Small gold medallion clasp in center of ribbon */}
        <rect
          x="104"
          y="214"
          width="52"
          height="16"
          rx="6"
          fill={s8 ? `url(#${goldId})` : '#F1F5F9'}
          stroke={s8 ? '#92400E' : '#94A3B8'}
          strokeWidth="1.8"
        />
        <text
          x="130"
          y="225"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="900"
          fill={s8 ? '#78350F' : '#64748B'}
        >
          O'ZBEKISTON
        </text>
      </g>
    </svg>
  );
};
