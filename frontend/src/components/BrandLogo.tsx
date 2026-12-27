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
          <linearGradient id="cpStudentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4338CA" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>

        {/* Rounded Emblem Badge */}
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#cpStudentGrad)" />

        {/* Graduation Cap (Mortarboard) */}
        <path
          d="M20 8L31.5 13L20 18L8.5 13L20 8Z"
          fill="#FFFFFF"
        />
        <path
          d="M13 15.5V19.5C13 21.2 16.1 22.8 20 22.8C23.9 22.8 27 21.2 27 19.5V15.5"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cap Tassel in Mint */}
        <path
          d="M30 13.8V19.5"
          stroke="#A7F3D0"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="30" cy="20.4" r="1.4" fill="#A7F3D0" />

        {/* Open Book Pages */}
        <path
          d="M9.5 25.5C9.5 24.4 10.4 23.6 11.5 23.8C14.2 24.2 17.5 25.2 20 26.8C22.5 25.2 25.8 24.2 28.5 23.8C29.6 23.6 30.5 24.4 30.5 25.5V30.5C30.5 31.3 29.8 31.9 29 31.8C26.2 31.4 22.7 32.1 20 33.5C17.3 32.1 13.8 31.4 11 31.8C10.2 31.9 9.5 31.3 9.5 30.5V25.5Z"
          fill="#FFFFFF"
          fillOpacity="0.2"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M20 26.8V33.3" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>

      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontWeight: 800, fontSize: '1.18rem', letterSpacing: '-0.025em', color: 'var(--text-primary)' }}>
            CareerPath<span className="gradient-text">AI</span>
          </span>
          <span style={{ fontSize: '0.67rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.02em' }}>
            Student Career &amp; Resume Hub
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
