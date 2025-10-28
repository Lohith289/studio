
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
        fill="#ef4444"
        stroke="#000"
        strokeWidth="6"
        textAnchor="middle" 
        dominantBaseline="middle"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* The U character as text */}
        <text x="30" y="55">U</text>
        
        {/* A symmetrical V drawn with a path */}
        <path d="M 52 25 L 68 85 L 84 25" />
      </g>
    </svg>
  );
}
