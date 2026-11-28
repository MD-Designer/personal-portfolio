import { useId } from "react";

const Logo = () => {
  const id = useId();

  return (
    <span className="group flex items-center gap-2.5">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        className="drop-shadow-[0_0_8px_rgba(236,72,153,0.6)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
      >
        <defs>
          <linearGradient
            id={id}
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="11"
          stroke={`url(#${id})`}
          strokeWidth="2"
        />
        <path
          d="M11 29V12l9 10 9-10v17"
          stroke={`url(#${id})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="8" r="1.8" fill="#fff" />
      </svg>

      <span className="font-serif text-lg font-bold uppercase tracking-widest text-white">
        Mile<span className="text-pink-500">on</span>
      </span>
    </span>
  );
};

export default Logo;