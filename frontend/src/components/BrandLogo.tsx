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
          <linearGradient id="cpLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="60%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="cpSpark" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#A7F3D0" />
          </linearGradient>
        </defs>

        {/* Rounded App Badge */}
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#cpLogoBg)" />

        {/* Ascending Career Trajectory & Node */}
        <path
          d="M11 27.5C15 27.5 16.5 21 20.5 19.5C24.5 18 25.5 13 29 11.5"
          stroke="url(#cpSpark)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="11" cy="27.5" r="2.2" fill="#FFFFFF" opacity="0.9" />
        <circle cx="20.5" cy="19.5" r="2.2" fill="#FFFFFF" />
        {/* North-Star / Opportunity Spark */}
        <path
          d="M29 7.5L30.1 10.4L33 11.5L30.1 12.6L29 15.5L27.9 12.6L25 11.5L27.9 10.4L29 7.5Z"
          fill="#FFFFFF"
        />
      </svg>

      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontWeight: 800, fontSize: '1.18rem', letterSpacing: '-0.025em', color: 'var(--text-primary)' }}>
            CareerPath<span className="gradient-text">AI</span>
          </span>
          <span style={{ fontSize: '0.67rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.02em' }}>
            Intelligent Career Platform
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
