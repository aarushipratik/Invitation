import { MapPin } from "lucide-react";
import { wedding as w } from "./wedding";
export function Lotus() {
  return (
    <svg
      className="lotus"
      viewBox="0 0 140 82"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      aria-hidden="true"
    >
      {[1, -1].map((s) => (
        <g key={s} transform={`translate(70 0) scale(${s} 1)`}>
          <path d="M0 11Q26 39 0 61 M0 23Q13 42 0 57 M8 22Q16 14 24 12Q32 46 0 61 M26 28Q36 19 44 20Q41 56 0 61 M41 35Q50 30 61 32Q44 60 0 61 M49 46Q57 44 65 49Q39 68 0 61 M0 61C15 62 29 80 43 63Q24 70 0 61 M17 37Q20 30 20 23 M26 44L37 29 M36 49L50 38" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              cx={30 + i * 6}
              cy={8 + i * i * 0.75}
              r="1"
              fill="currentColor"
              stroke="none"
            />
          ))}
        </g>
      ))}
      <path d="M70 0l3 5-3 4-3-4zM70 64l5 6-5 8-5-8z" fill="currentColor" />
    </svg>
  );
}
export function Venue() {
  return (
    <a className="location" href={w.maps} target="_blank" rel="noreferrer">
      <MapPin size={16} />
      {w.venue}, {w.city}
    </a>
  );
}
