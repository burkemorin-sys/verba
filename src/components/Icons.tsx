import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const
});

export const IconSun: React.FC<IconProps> = ({ size = 20 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

export const IconLayers: React.FC<IconProps> = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M12 2 2 7l10 5 10-5-10-5Z" />
    <path d="m2 17 10 5 10-5" />
    <path d="m2 12 10 5 10-5" />
  </svg>
);

export const IconBook: React.FC<IconProps> = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
  </svg>
);

export const IconFlask: React.FC<IconProps> = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M10 2v7.31L4.72 18.8A2 2 0 0 0 6.46 21.8h11.08a2 2 0 0 0 1.74-3L14 9.31V2" />
    <path d="M8.5 2h7" />
    <path d="M7 16h10" />
  </svg>
);

export const IconChart: React.FC<IconProps> = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M3 3v18h18" />
    <path d="M7 16v-4M12 16V8M17 16v-6" />
  </svg>
);

export const IconSettings: React.FC<IconProps> = ({ size = 19 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

export const IconVolume: React.FC<IconProps> = ({ size = 18 }) => (
  <svg {...base(size)}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

export const IconMic: React.FC<IconProps> = ({ size = 18 }) => (
  <svg {...base(size)}>
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path d="M5 10v2a7 7 0 0 0 14 0v-2" />
    <path d="M12 19v3" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 17 }) => (
  <svg {...base(size)}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const IconChevronRight: React.FC<IconProps> = ({ size = 18 }) => (
  <svg {...base(size)}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const IconChevronLeft: React.FC<IconProps> = ({ size = 18 }) => (
  <svg {...base(size)}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

export const IconPlus: React.FC<IconProps> = ({ size = 17 }) => (
  <svg {...base(size)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconX: React.FC<IconProps> = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const IconPlay: React.FC<IconProps> = ({ size = 17 }) => (
  <svg {...base(size)}>
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

export const IconStop: React.FC<IconProps> = ({ size = 17 }) => (
  <svg {...base(size)}>
    <rect x="5" y="5" width="14" height="14" rx="2" />
  </svg>
);

export const IconTrash: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);
