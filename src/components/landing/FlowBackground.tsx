/**
 * Abstract "flow of narratives" background: soft ribbons and thin threads in Nara blues.
 * Pure SVG, no image download. Decorative only.
 */
export function FlowBackground({ className = "", threads = true }: { className?: string; threads?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <svg className="absolute top-0 left-1/2 h-full min-h-[760px] w-[1800px] -translate-x-1/2 sm:w-[max(1800px,130vw)]" viewBox="0 0 1800 900" preserveAspectRatio="xMidYMin slice">
        <defs>
          <linearGradient id="flow-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#183B66" stopOpacity="0" />
            <stop offset=".25" stopColor="#183B66" stopOpacity=".55" />
            <stop offset=".6" stopColor="#3B82F6" stopOpacity=".65" />
            <stop offset="1" stopColor="#B9E6F8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="flow-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#B9E6F8" stopOpacity="0" />
            <stop offset=".35" stopColor="#B9E6F8" stopOpacity=".3" />
            <stop offset=".75" stopColor="#3B82F6" stopOpacity=".45" />
            <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="flow-c" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset=".5" stopColor="#60A5FA" stopOpacity=".5" />
            <stop offset="1" stopColor="#B9E6F8" stopOpacity="0" />
          </linearGradient>
          <filter id="flow-blur" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>

        <g filter="url(#flow-blur)" className="animate-flow">
          <path d="M-100 330 C 300 120, 640 520, 1000 300 S 1600 120, 1950 260" stroke="url(#flow-a)" strokeWidth="150" fill="none" strokeLinecap="round" />
          <path d="M-100 470 C 360 300, 760 640, 1140 420 S 1660 300, 1950 430" stroke="url(#flow-b)" strokeWidth="130" fill="none" strokeLinecap="round" />
          <path d="M-100 180 C 420 280, 820 40, 1240 190 S 1700 300, 1950 140" stroke="url(#flow-c)" strokeWidth="90" fill="none" strokeLinecap="round" />
        </g>

        {threads && (
          <g fill="none" stroke="#3B82F6" strokeLinecap="round" className="animate-flow-slow">
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`M-100 ${300 + i * 22} C 380 ${130 + i * 30}, 760 ${560 - i * 14}, 1120 ${340 + i * 12} S 1660 ${200 + i * 26}, 1950 ${320 + i * 18}`}
                strokeWidth={i % 3 === 0 ? 1.4 : 0.8}
                strokeOpacity={0.1 + (i % 4) * 0.05}
              />
            ))}
          </g>
        )}
      </svg>
      {/* Fade into the page below. */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-surface" />
    </div>
  );
}
