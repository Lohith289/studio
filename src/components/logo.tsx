
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <text 
        x="50" 
        y="55" 
        fontFamily="var(--font-space-grotesk), sans-serif" 
        fontWeight="bold" 
        fontSize="80" 
        fill="#ef4444"
        stroke="#000"
        strokeWidth="6"
        textAnchor="middle" 
        dominantBaseline="middle"
      >
        <tspan>U</tspan><tspan>V</tspan>
      </text>
    </svg>
  );
}
