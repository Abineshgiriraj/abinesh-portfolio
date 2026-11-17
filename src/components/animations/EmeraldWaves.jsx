// Lightweight geometric wave backdrop with a static fallback on reduced motion.
import './EmeraldWaves.css';

export default function EmeraldWaves() {
  return (
    <div className="emerald-wave-field" aria-hidden="true">
      <div className="emerald-wave-halo" />
      <svg className="emerald-wave-lines" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id="emerald-wave-gradient" x1="0%" y1="40%" x2="100%" y2="40%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
            <stop offset="46%" stopColor="#22c55e" stopOpacity=".38" />
            <stop offset="100%" stopColor="#86efac" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 11 }, (_, index) => (
          <path
            key={index}
            d={`M -80 ${340 + index * 20} C 200 ${160 + index * 12}, 380 ${550 - index * 11}, 650 ${355 + index * 8} S 970 ${190 + index * 10}, 1290 ${285 + index * 14}`}
            fill="none"
            stroke="url(#emerald-wave-gradient)"
            strokeWidth={index % 3 === 0 ? '1.4' : '.8'}
          />
        ))}
      </svg>
      <div className="emerald-wave-noise" />
    </div>
  );
}
