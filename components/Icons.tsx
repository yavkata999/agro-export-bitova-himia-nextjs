type IconProps = { className?: string; size?: number };

const base = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
};

export const InfoIcon = ({ className, size = 16 }: IconProps) => (
    <svg {...base} width={size} height={size} className={className}>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
);

export const CheckIcon = ({ className }: IconProps) => (
    <svg {...base} className={className}>
        <path d="M5 13l4 4L19 7" />
    </svg>
);

export const DocumentIcon = ({ className }: IconProps) => (
    <svg {...base} className={className}>
        <path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);
