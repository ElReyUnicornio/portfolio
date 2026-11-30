import type { SVGProps } from "preact/compat";
export default function DevIcon(props: SVGProps<SVGSVGElement>) {
    return(
        <svg {...props} width="25" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
                d="M6.9091 5.90909L1.45456 11.3636L6.9091 16.8182M17.8182 16.8182L23.2727 11.3636L17.8182 5.90909M15.0909 1.81818L9.63638 20.9091" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"/>
        </svg>
    );
}