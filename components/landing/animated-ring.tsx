"use client";

export function AnimatedRing() {
  const centerX = 250;
  const centerY = 250;
  const radius = 200;
  const lineCount = 80;
  const innerRadius = 160;

  // Generate radiating lines
  const lines = Array.from({ length: lineCount }, (_, i) => {
    const angle = (i / lineCount) * Math.PI * 2;
    const x1 = centerX + innerRadius * Math.cos(angle);
    const y1 = centerY + innerRadius * Math.sin(angle);
    const x2 = centerX + radius * Math.cos(angle);
    const y2 = centerY + radius * Math.sin(angle);

    // Orange section spans from roughly 45 to 90 degrees (quarter section)
    const isOrange = i >= 10 && i <= 28;

    return (
      <line
        key={`line-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={isOrange ? "#f97316" : "#999999"}
        strokeWidth="1.5"
        opacity={isOrange ? 1 : 0.5}
      />
    );
  });

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        width="500"
        height="500"
        viewBox="0 0 500 500"
        className="w-full max-w-lg h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>{`
            @keyframes spin-ring {
              from {
                transform: rotate(0deg);
              }
              to {
                transform: rotate(360deg);
              }
            }

            @keyframes spin-reverse {
              from {
                transform: rotate(360deg);
              }
              to {
                transform: rotate(0deg);
              }
            }

            .rotating-lines {
              animation: spin-ring 25s linear infinite;
              transform-origin: 250px 250px;
            }

            .rotating-reverse {
              animation: spin-reverse 35s linear infinite;
              transform-origin: 250px 250px;
            }
          `}</style>
        </defs>

        {/* Rotating radiating lines */}
        <g className="rotating-lines">{lines}</g>

        {/* Inner circle guide - rotating opposite direction */}
        <g className="rotating-reverse">
          <circle
            cx={centerX}
            cy={centerY}
            r={innerRadius}
            fill="none"
            stroke="#999999"
            strokeWidth="1"
            opacity="0.3"
            strokeDasharray="4 2"
          />
        </g>

        {/* Center white circle */}
        <circle cx={centerX} cy={centerY} r="35" fill="white" />

        {/* Center text O */}
        <text
          x={centerX}
          y={centerY}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="52"
          fontWeight="bold"
          fill="#3f3f3f"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          O
        </text>
      </svg>
    </div>
  );
}
