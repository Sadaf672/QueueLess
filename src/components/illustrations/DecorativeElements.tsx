"use client";

export function GridPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path
            d="M 60 0 L 0 0 0 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeOpacity="0.06"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

export function DotPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" fillOpacity="0.08" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}

export function FloatingOrb({
  size = 200,
  color = "#8b5cf6",
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        ...style,
      }}
    />
  );
}

export function WaveDivider({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""} ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        <path
          d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z"
          fill="currentColor"
          fillOpacity="0.05"
        />
        <path
          d="M0 80C240 40 480 100 720 80C960 60 1200 100 1440 80V120H0V80Z"
          fill="currentColor"
          fillOpacity="0.03"
        />
      </svg>
    </div>
  );
}

export function AbstractShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M45.1,-58.2C57.4,-49.8,65.6,-34.5,70.1,-17.8C74.6,-1.1,75.4,17,68.5,31.2C61.6,45.4,47,55.7,31.5,63.1C16,70.5,-0.4,75,-17.2,73.1C-34,71.2,-51.2,62.9,-62.1,49.5C-73,36.1,-77.6,17.5,-75.3,0.7C-73,-16.1,-63.8,-30.1,-51.7,-39.3C-39.6,-48.5,-24.6,-52.9,-8.4,-56.1C7.8,-59.3,32.8,-66.6,45.1,-58.2Z"
        transform="translate(100 100)"
        fill="currentColor"
        fillOpacity="0.06"
      />
    </svg>
  );
}

export function TokenVisual({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background card */}
      <rect x="10" y="10" width="280" height="180" rx="20" fill="url(#tvGrad)" />
      <rect x="14" y="14" width="272" height="172" rx="18" fill="white" fillOpacity="0.05" />

      {/* Token number */}
      <text x="30" y="70" fill="white" fontSize="12" fontFamily="system-ui" fontWeight="600" fillOpacity="0.6">
        QUEUE TOKEN
      </text>
      <text x="30" y="120" fill="white" fontSize="52" fontFamily="system-ui" fontWeight="900" letterSpacing="-2">
        QL-421
      </text>

      {/* Status badge */}
      <rect x="220" y="40" width="56" height="24" rx="12" fill="#10b981" fillOpacity="0.2" />
      <circle cx="234" cy="52" r="4" fill="#10b981" />
      <text x="244" y="56" fill="#10b981" fontSize="9" fontFamily="system-ui" fontWeight="600">
        ACTIVE
      </text>

      {/* Queue dots */}
      <circle cx="40" cy="160" r="10" fill="#10b981" />
      <circle cx="70" cy="160" r="10" fill="#3b82f6" />
      <circle cx="100" cy="160" r="10" fill="#8b5cf6" />
      <circle cx="130" cy="160" r="10" fill="white" fillOpacity="0.15" />
      <circle cx="160" cy="160" r="10" fill="white" fillOpacity="0.1" />
      <circle cx="190" cy="160" r="10" fill="white" fillOpacity="0.08" />

      {/* Connecting lines */}
      <line x1="50" y1="160" x2="60" y2="160" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="80" y1="160" x2="90" y2="160" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="110" y1="160" x2="120" y2="160" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
      <line x1="140" y1="160" x2="150" y2="160" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
      <line x1="170" y1="160" x2="180" y2="160" stroke="white" strokeOpacity="0.08" strokeWidth="1" />

      {/* Labels */}
      <text x="30" y="182" fill="white" fontSize="7" fontFamily="system-ui" fillOpacity="0.4">Done</text>
      <text x="62" y="182" fill="white" fontSize="7" fontFamily="system-ui" fillOpacity="0.4">Serving</text>
      <text x="88" y="182" fill="white" fontSize="7" fontFamily="system-ui" fillOpacity="0.6" fontWeight="600">You</text>
      <text x="122" y="182" fill="white" fontSize="7" fontFamily="system-ui" fillOpacity="0.4">Next</text>

      <defs>
        <linearGradient id="tvGrad" x1="10" y1="10" x2="290" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6c3ce1" />
          <stop offset="0.5" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
