interface BrandLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export const BrandLogo = ({ size = 34, showText = true, className = '' }: BrandLogoProps) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', userSelect: 'none' }} className={className}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cpBadgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4338CA" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>

        {/* Outer Emblem */}
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#cpBadgeGrad)" />

        {/* Minimal Resume Page Card */}
        <path
          d="M12 10.5C12 9.67 12.67 9 13.5 9H21.5L26 13.5V28.5C26 29.33 25.33 30 24.5 30H13.5C12.67 30 12 29.33 12 28.5V10.5Z"
          fill="#FFFFFF"
          fillOpacity="0.18"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />

        {/* Resume Lines */}
        <path d="M15.5 16H21" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
        <path d="M15.5 20H19.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />

        {/* Upward Career Growth Arrow + AI Spark */}
        <path
          d="M16 25.5L23.5 18L28.5 13"
          stroke="#A7F3D0"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M24 13H28.5V17.5"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontWeight: 800, fontSize: '1.18rem', letterSpacing: '-0.025em', color: 'var(--text-primary)' }}>
            CareerPath<span className="gradient-text">AI</span>
          </span>
          <span style={{ fontSize: '0.67rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.02em' }}>
            Resume &amp; Career Intelligence
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
