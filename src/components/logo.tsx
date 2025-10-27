import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path 
            d="M16 4C10.48 4 6 8.48 6 14C6 21.5 16 28 16 28C16 28 26 21.5 26 14C26 8.48 21.52 4 16 4Z" 
            className="stroke-primary" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M12 14C12 11.7909 13.7909 10 16 10C18.2091 10 20 11.7909 20 14V18H12V14Z"
            className="stroke-primary" 
            strokeWidth="2"
        />
    </svg>
  );
}
