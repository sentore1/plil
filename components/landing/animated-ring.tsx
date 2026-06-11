"use client";

export function AnimatedRing() {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        style={{
          filter: "drop-shadow(0 0 30px rgba(0, 0, 0, 0.05))",
        }}
      >
        <defs>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            
            .ring {
              animation: spin 20s linear infinite;
              transform-origin: 100px 100px;
            }
            
            .ring-reverse {
              animation: spin 25s linear infinite reverse;
              transform-origin: 100px 100px;
            }
          `}</style>
        </defs>

        {/* Outer ring - gray with lines */}
        <g className="ring">
          <circle
            cx="100"
            cy="100"
            r="85"
            fill="none"
            stroke="url(#grayGradient)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray="8,4"
            opacity="0.6"
          />
        </g>

        {/* Inner orange accent ring */}
        <g className="ring-reverse">
          <circle
            cx="100"
            cy="100"
            r="85"
            fill="none"
            stroke="url(#orangeGradient)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray="50,280"
            opacity="0.9"
          />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="grayGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#888888" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#aaaaaa" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b35" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff8a50" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center O letter */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-8xl font-display text-foreground opacity-30">O</span>
      </div>
    </div>
  );
}
