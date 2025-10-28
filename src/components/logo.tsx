
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g 
        fontFamily="var(--font-space-grotesk), sans-serif" 
        fontWeight="bold" 
        fontSize="80" 
        fill="hsl(var(--primary))"
        textAnchor="middle" 
        dominantBaseline="middle"
      >
        <text>
          <tspan x="50" y="60">V</tspan>
        </text>
      </g>
    </svg>
  );
}
