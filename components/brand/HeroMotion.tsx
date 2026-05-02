export type HeroMotionVariant =
  | "home"
  | "about"
  | "ai"
  | "services"
  | "finance"
  | "technology"
  | "strategy"
  | "audience"
  | "enterprise"
  | "growth"
  | "funded"
  | "builders"
  | "insights"
  | "contact";

const labels: Record<HeroMotionVariant, [string, string, string]> = {
  home: ["Finance", "Technology", "Strategy"],
  about: ["Teams", "Systems", "Work"],
  ai: ["Human", "AI", "Control"],
  services: ["Finance", "Technology", "Strategy"],
  finance: ["Finance", "Cash", "Capital"],
  technology: ["Technology", "Security", "AI"],
  strategy: ["Strategy", "Process", "Change"],
  audience: ["Leaders", "Teams", "Capital"],
  enterprise: ["Executives", "Programs", "Delivery"],
  growth: ["Scale", "Controls", "Pace"],
  funded: ["Funding", "Build", "Reporting"],
  builders: ["Product", "Security", "Scale"],
  insights: ["Signal", "Pattern", "Point of view"],
  contact: ["Situation", "Fit", "Next step"],
};

function VariantShape({ variant }: { variant: HeroMotionVariant }) {
  if (variant === "ai") {
    return (
      <g className="motion-layer">
        <circle className="motion-orbit" cx="250" cy="154" r="62" fill="none" stroke="#00B2A9" strokeOpacity=".38" />
        <circle className="motion-orbit motion-delay-1" cx="250" cy="154" r="92" fill="none" stroke="#F2F4F7" strokeOpacity=".18" />
        <path className="motion-flow" d="M168 154h164" />
        <circle className="motion-node" cx="250" cy="154" r="20" />
        <circle className="motion-dot" cx="188" cy="154" r="5" />
        <circle className="motion-dot motion-delay-2" cx="312" cy="154" r="5" />
      </g>
    );
  }

  if (variant === "finance") {
    return (
      <g className="motion-layer">
        {[164, 194, 224, 254, 284, 314].map((x, index) => (
          <rect
            key={x}
            className={`motion-bar motion-delay-${index % 3}`}
            x={x}
            y={122 - index * 4}
            width="14"
            height={64 + index * 4}
            rx="3"
          />
        ))}
        <path className="motion-flow" d="M158 186C190 142 222 166 250 136s56-10 86-58" />
        <circle className="motion-node" cx="336" cy="78" r="9" />
      </g>
    );
  }

  if (variant === "technology" || variant === "builders") {
    return (
      <g className="motion-layer">
        <path className="motion-flow" d="M154 176h70v-48h76v-34h56" />
        <rect className="motion-panel motion-float" x="154" y="92" width="76" height="36" rx="4" />
        <rect className="motion-panel motion-float motion-delay-1" x="242" y="138" width="86" height="36" rx="4" />
        <circle className="motion-node" cx="356" cy="94" r="12" />
        <circle className="motion-dot" cx="198" cy="110" r="4" />
        <circle className="motion-dot motion-delay-2" cx="286" cy="156" r="4" />
      </g>
    );
  }

  if (variant === "strategy") {
    return (
      <g className="motion-layer">
        <path className="motion-flow" d="M148 196h54v-34h54v-34h54V94h54" />
        <path className="motion-flow motion-delay-1" d="M148 158h78v-38h78" />
        <circle className="motion-node" cx="364" cy="94" r="13" />
        <rect className="motion-panel" x="156" y="70" width="58" height="26" rx="4" />
      </g>
    );
  }

  if (variant === "insights") {
    return (
      <g className="motion-layer">
        <circle cx="252" cy="154" r="96" fill="none" stroke="#F2F4F7" strokeOpacity=".12" />
        <circle cx="252" cy="154" r="54" fill="none" stroke="#F2F4F7" strokeOpacity=".12" />
        <path className="motion-sweep" d="M252 154 354 96" />
        <circle className="motion-node" cx="252" cy="154" r="10" />
        <circle className="motion-dot" cx="314" cy="108" r="5" />
        <circle className="motion-dot motion-delay-1" cx="204" cy="188" r="5" />
      </g>
    );
  }

  if (variant === "contact") {
    return (
      <g className="motion-layer">
        <path className="motion-flow" d="M150 116h80v42h78v-48h44" />
        <rect className="motion-panel motion-float" x="152" y="88" width="74" height="54" rx="4" />
        <path d="M320 112l16 16 34-42" fill="none" stroke="#00B2A9" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="motion-node" cx="352" cy="110" r="12" />
      </g>
    );
  }

  return (
    <g className="motion-layer">
      <path className="motion-flow" d="M146 108h74v46h78v-36h62" />
      <path className="motion-flow motion-delay-1" d="M146 154h72v38h114" />
      <path className="motion-flow motion-delay-2" d="M146 202h118v-48" />
      <circle className="motion-node" cx="360" cy="118" r="13" />
      <circle className="motion-dot" cx="220" cy="108" r="5" />
      <circle className="motion-dot motion-delay-1" cx="298" cy="154" r="5" />
      <circle className="motion-dot motion-delay-2" cx="264" cy="202" r="5" />
    </g>
  );
}

export function HeroMotion({ variant = "home" }: { variant?: HeroMotionVariant }) {
  const [first, second, third] = labels[variant];

  return (
    <div className="hero-motion" aria-hidden="true">
      <svg viewBox="0 0 520 320" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id={`heroGlow-${variant}`} x1="92" y1="70" x2="432" y2="248" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00B2A9" stopOpacity=".28" />
            <stop offset="1" stopColor="#F2F4F7" stopOpacity=".05" />
          </linearGradient>
        </defs>
        <rect x="18" y="18" width="484" height="284" rx="8" fill={`url(#heroGlow-${variant})`} />
        <rect x="18.5" y="18.5" width="483" height="283" rx="7.5" stroke="#F2F4F7" strokeOpacity=".12" />
        <g className="motion-grid">
          <path d="M74 58v208M164 58v208M254 58v208M344 58v208M434 58v208" />
          <path d="M64 84h392M64 142h392M64 200h392M64 258h392" />
        </g>
        <g className="motion-inputs">
          <rect x="54" y="82" width="84" height="34" rx="4" />
          <rect x="54" y="138" width="84" height="34" rx="4" />
          <rect x="54" y="194" width="84" height="34" rx="4" />
          <text x="74" y="104">{first}</text>
          <text x="74" y="160">{second}</text>
          <text x="74" y="216">{third}</text>
        </g>
        <VariantShape variant={variant} />
        <g className="motion-output">
          <rect x="382" y="202" width="78" height="28" rx="4" />
          <rect x="382" y="238" width="54" height="8" rx="4" />
        </g>
      </svg>
    </div>
  );
}
