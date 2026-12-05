import React from 'react';
import {
  GraduationCap,
  ShoppingBag,
  Briefcase,
  Headphones,
  Shirt,
  LampDesk,
  Luggage,
  Video,
  Globe,
} from 'lucide-react';

export const GatewayIllustration: React.FC<{
  type: 'international' | 'store' | 'jobs';
}> = ({ type }) => {
  if (type === 'international') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#0B2358] via-[#133378] to-[#0A1B44] flex items-center justify-center">
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="intl-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E5C16C" />
              <stop offset="100%" stopColor="#B88928" />
            </linearGradient>
          </defs>
          <circle cx="315" cy="40" r="95" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <circle cx="315" cy="40" r="65" fill="none" stroke="rgba(229,193,108,0.18)" strokeWidth="1" />
          <path d="M0 165 Q 110 130 220 155 T 400 138 L 400 200 L 0 200 Z" fill="rgba(255,255,255,0.05)" />
          {/* Architectural Campus Columns */}
          <rect x="44" y="138" width="132" height="10" rx="2" fill="rgba(255,255,255,0.16)" />
          <polygon points="40,86 110,50 180,86" fill="url(#intl-gold)" opacity="0.92" />
          <rect x="56" y="88" width="14" height="50" fill="rgba(255,255,255,0.88)" />
          <rect x="85" y="88" width="14" height="50" fill="rgba(255,255,255,0.88)" />
          <rect x="114" y="88" width="14" height="50" fill="rgba(255,255,255,0.88)" />
          <rect x="143" y="88" width="14" height="50" fill="rgba(255,255,255,0.88)" />
          {/* Flight Arc & Destination Nodes */}
          <path
            d="M 190 120 Q 260 55 342 82"
            fill="none"
            stroke="#E5C16C"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <circle cx="242" cy="84" r="4" fill="#E5C16C" />
          <circle cx="295" cy="70" r="4" fill="#FFFFFF" />
          <circle cx="342" cy="82" r="5" fill="#E5C16C" />
        </svg>
        <div className="absolute bottom-3 right-3 rounded-lg bg-white/10 p-2 backdrop-blur-xs text-[#E5C16C]">
          <GraduationCap className="h-5 w-5" />
        </div>
      </div>
    );
  }

  if (type === 'store') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 flex items-center justify-center">
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <rect x="0" y="142" width="400" height="58" fill="#E2E8F0" opacity="0.65" />
          {/* Studio Product Silhouette: Headphones + Watch + Parcel Box */}
          <circle cx="135" cy="95" r="46" fill="none" stroke="#0B2358" strokeWidth="10" strokeLinecap="round" />
          <rect x="84" y="92" width="20" height="42" rx="8" fill="#0B2358" />
          <rect x="166" y="92" width="20" height="42" rx="8" fill="#0B2358" />
          <rect x="90" y="100" width="8" height="26" rx="4" fill="#C89B3C" />
          <rect x="172" y="100" width="8" height="26" rx="4" fill="#C89B3C" />
          {/* Minimalist Tote / Package */}
          <rect x="225" y="72" width="96" height="82" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M 250 72 C 250 48, 296 48, 296 72" fill="none" stroke="#0B2358" strokeWidth="5" strokeLinecap="round" />
          <rect x="242" y="102" width="62" height="8" rx="4" fill="#0B2358" opacity="0.85" />
          <rect x="242" y="118" width="40" height="6" rx="3" fill="#C89B3C" />
        </svg>
        <div className="absolute bottom-3 right-3 rounded-lg bg-[#0B2358]/10 p-2 text-[#0B2358]">
          <ShoppingBag className="h-5 w-5" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#091B45] via-[#0E2966] to-[#153982] flex items-center justify-center">
      <svg
        viewBox="0 0 400 200"
        className="h-full w-full object-cover"
        aria-hidden="true"
      >
        <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        {/* Passport & Briefcase Motif */}
        <rect x="78" y="46" width="84" height="114" rx="8" fill="#173D8C" stroke="rgba(229,193,108,0.65)" strokeWidth="2" />
        <circle cx="120" cy="92" r="22" fill="none" stroke="#E5C16C" strokeWidth="2" />
        <ellipse cx="120" cy="92" rx="10" ry="22" fill="none" stroke="#E5C16C" strokeWidth="1.5" />
        <line x1="98" y1="92" x2="142" y2="92" stroke="#E5C16C" strokeWidth="1.5" />
        <rect x="98" y="128" width="44" height="6" rx="3" fill="#E5C16C" />
        {/* Briefcase Card */}
        <rect x="196" y="74" width="128" height="84" rx="10" fill="rgba(255,255,255,0.95)" />
        <path d="M 238 74 L 238 60 Q 238 54 244 54 L 276 54 Q 282 54 282 60 L 282 74" fill="none" stroke="#E5C16C" strokeWidth="5" />
        <rect x="196" y="106" width="128" height="5" fill="#E2E8F0" />
        <rect x="248" y="100" width="24" height="16" rx="3" fill="#0B2358" />
        <circle cx="260" cy="108" r="3" fill="#E5C16C" />
      </svg>
      <div className="absolute bottom-3 right-3 rounded-lg bg-white/10 p-2 backdrop-blur-xs text-[#E5C16C]">
        <Briefcase className="h-5 w-5" />
      </div>
    </div>
  );
};

export const ProductVisual: React.FC<{
  type: 'electronics' | 'fashion' | 'lifestyle' | 'travel' | 'live';
  title: string;
}> = ({ type, title }) => {
  const configs = {
    electronics: {
      bg: 'from-slate-100 to-slate-200/80',
      accent: '#0B2358',
      secondary: '#C89B3C',
      Icon: Headphones,
    },
    fashion: {
      bg: 'from-stone-100 to-slate-200/70',
      accent: '#1E293B',
      secondary: '#94A3B8',
      Icon: Shirt,
    },
    lifestyle: {
      bg: 'from-slate-50 to-slate-200/60',
      accent: '#0F3D5E',
      secondary: '#C89B3C',
      Icon: LampDesk,
    },
    travel: {
      bg: 'from-blue-50/70 to-slate-200/70',
      accent: '#0B2358',
      secondary: '#3B82F6',
      Icon: Luggage,
    },
    live: {
      bg: 'from-amber-50/80 to-slate-200/70',
      accent: '#9A6B12',
      secondary: '#0B2358',
      Icon: Video,
    },
  };

  const cfg = configs[type] || configs.electronics;
  const Icon = cfg.Icon;

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${cfg.bg} flex items-center justify-center`}
      role="img"
      aria-label={title}
    >
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <circle cx="160" cy="120" r="78" fill="#FFFFFF" opacity="0.72" />
        <circle cx="160" cy="120" r="62" fill="none" stroke={cfg.accent} strokeWidth="1" opacity="0.14" />
        <rect x="64" y="190" width="192" height="10" rx="5" fill={cfg.accent} opacity="0.08" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/80"
          style={{ color: cfg.accent }}
        >
          <Icon className="h-8 w-8 stroke-[1.75]" />
        </div>
      </div>
    </div>
  );
};

export const CountryEmblem: React.FC<{
  code: string;
  accentColor?: string;
}> = ({ code, accentColor = '#0B2358' }) => {
  const upper = code.toUpperCase().slice(0, 3);
  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white font-semibold tracking-tight shadow-xs"
      style={{ backgroundColor: accentColor }}
    >
      {upper ? (
        <span className="font-mono-num text-sm">{upper}</span>
      ) : (
        <Globe className="h-5 w-5" />
      )}
    </div>
  );
};
