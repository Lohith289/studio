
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
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="4"
        paintOrder="stroke"
        textAnchor="middle" 
        dominantBaseline="middle"
      >
        <text>
          <tspan x="30" y="60">U</tspan>
          <tspan x="70" y="60">V</tspan>
        </text>
      </g>
    </svg>
  );
}
