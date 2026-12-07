import React from 'react';

/**
 * Shared cosmic starfield background for the authenticated CreateAI experience.
 * Uses seamless tiled SVG star patterns across 3 depth layers plus soft radial
 * nebula clouds (zero expensive blur filters, zero JS timers, pointer-events: none).
 */
export default function CosmicStarfield() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(160deg,#0A0B1E_0%,#11102B_52%,#17133C_100%)]"
    >
      {/* Soft Radial Nebula Clouds (no large CSS blur filters) */}
      <div
        className="nebula-cloud-a absolute -top-[18%] -left-[12%] h-[68rem] w-[68rem]"
        style={{
          background:
            'radial-gradient(circle at 42% 44%, rgba(118, 87, 255, 0.22) 0%, rgba(61, 44, 141, 0.14) 36%, transparent 70%)',
        }}
      />
      <div
        className="nebula-cloud-b absolute top-[12%] -right-[16%] h-[62rem] w-[62rem]"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(84, 214, 255, 0.11) 0%, rgba(36, 59, 138, 0.14) 34%, rgba(61, 44, 141, 0.08) 54%, transparent 72%)',
        }}
      />
      <div
        className="nebula-cloud-a absolute -bottom-[24%] left-[22%] h-[58rem] w-[58rem]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 92, 138, 0.09) 0%, rgba(255, 138, 91, 0.05) 26%, rgba(61, 44, 141, 0.14) 48%, transparent 70%)',
        }}
      />

      {/* Star Layer 1 (Far): Tiny soft lavender & white stars */}
      <div className="star-layer-far absolute inset-0 h-[200%] w-[200%] opacity-65">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stars-far" width="260" height="260" patternUnits="userSpaceOnUse">
              <circle cx="24" cy="36" r="0.9" fill="#F7F5FF" fillOpacity="0.65" />
              <circle cx="88" cy="18" r="0.8" fill="#B8A7FF" fillOpacity="0.55" />
              <circle cx="146" cy="64" r="1" fill="#F7F5FF" fillOpacity="0.5" />
              <circle cx="218" cy="42" r="0.8" fill="#54D6FF" fillOpacity="0.45" />
              <circle cx="52" cy="118" r="0.85" fill="#B8A7FF" fillOpacity="0.6" />
              <circle cx="122" cy="144" r="0.9" fill="#F7F5FF" fillOpacity="0.55" />
              <circle cx="192" cy="112" r="0.8" fill="#B8A7FF" fillOpacity="0.45" />
              <circle cx="244" cy="166" r="1" fill="#F7F5FF" fillOpacity="0.6" />
              <circle cx="38" cy="212" r="0.8" fill="#54D6FF" fillOpacity="0.4" />
              <circle cx="104" cy="236" r="0.95" fill="#F7F5FF" fillOpacity="0.6" />
              <circle cx="176" cy="204" r="0.85" fill="#B8A7FF" fillOpacity="0.5" />
              <circle cx="232" cy="242" r="0.8" fill="#F7F5FF" fillOpacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stars-far)" />
        </svg>
      </div>

      {/* Star Layer 2 (Mid): Medium glowing stars with gentle twinkle */}
      <div className="star-layer-mid star-twinkle-a absolute inset-0 h-[200%] w-[200%]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stars-mid" width="340" height="340" patternUnits="userSpaceOnUse">
              <circle cx="48" cy="72" r="1.35" fill="#F7F5FF" fillOpacity="0.85" />
              <circle cx="164" cy="38" r="1.2" fill="#B8A7FF" fillOpacity="0.75" />
              <circle cx="272" cy="96" r="1.4" fill="#54D6FF" fillOpacity="0.65" />
              <circle cx="96" cy="186" r="1.2" fill="#F7F5FF" fillOpacity="0.75" />
              <circle cx="212" cy="168" r="1.5" fill="#B8A7FF" fillOpacity="0.8" />
              <circle cx="316" cy="224" r="1.15" fill="#FF5C8A" fillOpacity="0.55" />
              <circle cx="64" cy="288" r="1.3" fill="#54D6FF" fillOpacity="0.6" />
              <circle cx="188" cy="296" r="1.35" fill="#F7F5FF" fillOpacity="0.8" />
              <circle cx="292" cy="312" r="1.2" fill="#B8A7FF" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stars-mid)" />
        </svg>
      </div>

      {/* Star Layer 3 (Near): Sparse brighter pinpoint highlights */}
      <div className="star-layer-near star-twinkle-b absolute inset-0 h-[200%] w-[200%]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stars-near" width="460" height="460" patternUnits="userSpaceOnUse">
              <circle cx="84" cy="108" r="1.9" fill="#F7F5FF" fillOpacity="0.88" />
              <circle cx="84" cy="108" r="4.5" fill="#7657FF" fillOpacity="0.22" />

              <circle cx="298" cy="76" r="1.8" fill="#54D6FF" fillOpacity="0.82" />
              <circle cx="298" cy="76" r="4.2" fill="#54D6FF" fillOpacity="0.18" />

              <circle cx="192" cy="264" r="1.7" fill="#B8A7FF" fillOpacity="0.85" />
              <circle cx="192" cy="264" r="4" fill="#7657FF" fillOpacity="0.18" />

              <circle cx="394" cy="322" r="1.6" fill="#FF8A5B" fillOpacity="0.65" />
              <circle cx="394" cy="322" r="3.8" fill="#FF5C8A" fillOpacity="0.14" />

              <circle cx="118" cy="396" r="1.85" fill="#F7F5FF" fillOpacity="0.82" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stars-near)" />
        </svg>
      </div>
    </div>
  );
}
