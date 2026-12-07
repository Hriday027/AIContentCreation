import React from 'react';

export default function Logo({ size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSize} relative inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7657FF] via-[#54D6FF] to-[#FF8A5B] p-[1.5px] shadow-[0_0_22px_rgba(118,87,255,0.42)]`}
      >
        <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#11102B]">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <defs>
              <linearGradient id="createai-mark" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#54D6FF" />
                <stop offset="55%" stopColor="#B8A7FF" />
                <stop offset="100%" stopColor="#FF8A5B" />
              </linearGradient>
            </defs>
            <path
              d="M12 2.5L14.4 8.8L21 11.2L14.4 13.6L12 20L9.6 13.6L3 11.2L9.6 8.8L12 2.5Z"
              stroke="url(#createai-mark)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="18.5" cy="5.5" r="1.5" fill="#FF8A5B" />
          </svg>
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`${textSize} font-display font-bold tracking-tight text-[#F7F5FF]`}>
          Create<span className="text-[#B8A7FF]">AI</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[0.65rem] font-medium tracking-widest text-[#B8A7FF]/75 uppercase">
            Creative Studio
          </span>
        )}
      </span>
    </span>
  );
}
