import React from "react";

interface Props {
  id: string;
  featured?: boolean;
}

function renderGraphic(id: string) {
  switch (id) {
    case "spare-parts-2026":
      return (
        <>
          <circle cx="44" cy="36" r="14" stroke="#cbc1f0" strokeWidth="1.5" strokeDasharray="3 2" fill="#cbc1f0" fillOpacity="0.12" />
          <line x1="44" y1="36" x2="20" y2="72" stroke="#d3ccf2" strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="44" y1="36" x2="44" y2="82" stroke="#d3ccf2" strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="44" y1="36" x2="68" y2="72" stroke="#d3ccf2" strokeOpacity="0.65" strokeWidth="1.3" />
          <circle cx="44" cy="36" r="4.5" fill="#ece9f6" />
          <circle cx="20" cy="72" r="4" fill="#cbc1f0" />
          <circle cx="44" cy="82" r="4" fill="#cbc1f0" />
          <circle cx="68" cy="72" r="4" fill="#cbc1f0" />
          <path d="M16 24 L26 24 M62 24 L72 24" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.2" />
        </>
      );
    case "thesis-2025":
      return (
        <>
          <rect x="20" y="18" width="48" height="66" rx="4" fill="#cbc1f0" fillOpacity="0.1" stroke="#cbc1f0" strokeOpacity="0.7" strokeWidth="1.4" />
          <line x1="27" y1="18" x2="27" y2="84" stroke="#cbc1f0" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="48,33 60,46 48,59 36,46" fill="#ece9f6" fillOpacity="0.22" stroke="#ece9f6" strokeWidth="1.3" />
          <line x1="35" y1="69" x2="59" y2="69" stroke="#d3ccf2" strokeOpacity="0.7" strokeWidth="1.4" />
          <line x1="38" y1="75" x2="56" y2="75" stroke="#d3ccf2" strokeOpacity="0.4" strokeWidth="1.2" />
        </>
      );
    case "opticl-2025":
      return (
        <>
          <rect x="14" y="22" width="60" height="58" rx="6" fill="#cbc1f0" fillOpacity="0.1" stroke="#ece9f6" strokeOpacity="0.7" strokeWidth="1.3" />
          <circle cx="23" cy="31" r="2" fill="#cbc1f0" />
          <circle cx="30" cy="31" r="2" fill="#d3ccf2" />
          <circle cx="37" cy="31" r="2" fill="#ffffff" fillOpacity="0.45" />
          <line x1="14" y1="38" x2="74" y2="38" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />
          <path d="M28 50 L21 57 L28 64" stroke="#ece9f6" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 50 L67 57 L60 64" stroke="#ece9f6" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="48" y1="47" x2="40" y2="67" stroke="#cbc1f0" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );
    case "mio-cl-2025":
      return (
        <>
          <polygon points="20,76 26,34 60,24 70,56 48,80" fill="#cbc1f0" fillOpacity="0.14" stroke="#cbc1f0" strokeWidth="1.4" />
          <path d="M16 62 C32 46, 52 50, 72 30" stroke="#ece9f6" strokeWidth="1.7" fill="none" />
          <circle cx="44" cy="49" r="3.5" fill="#ece9f6" />
          <circle cx="60" cy="24" r="2.8" fill="#d3ccf2" />
          <circle cx="26" cy="34" r="2.8" fill="#d3ccf2" />
        </>
      );
    case "aaai-llm-or-2025":
      return (
        <>
          <rect x="16" y="22" width="56" height="22" rx="4" fill="#ffffff" fillOpacity="0.06" stroke="#d3ccf2" strokeOpacity="0.55" strokeWidth="1.2" />
          <line x1="23" y1="30" x2="54" y2="30" stroke="#ece9f6" strokeWidth="1.4" />
          <line x1="23" y1="36" x2="42" y2="36" stroke="#cbc1f0" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M44 46 L44 56" stroke="#cbc1f0" strokeWidth="1.4" />
          <polygon points="44,60 64,72 44,84 24,72" fill="#cbc1f0" fillOpacity="0.16" stroke="#ece9f6" strokeWidth="1.3" />
        </>
      );
    case "counterfactual-regions-2024":
      return (
        <>
          <path d="M16 78 Q42 54 72 24" stroke="#ffffff" strokeOpacity="0.35" strokeDasharray="3 3" strokeWidth="1.3" fill="none" />
          <rect x="38" y="34" width="26" height="24" rx="2" fill="#cbc1f0" fillOpacity="0.2" stroke="#ece9f6" strokeWidth="1.5" />
          <circle cx="25" cy="65" r="3.5" fill="#d3ccf2" />
          <path d="M28 62 L38 52" stroke="#cbc1f0" strokeWidth="1.4" />
          <circle cx="51" cy="46" r="3" fill="#ece9f6" />
        </>
      );
    case "ocl-survey-2024":
      return (
        <>
          <circle cx="44" cy="52" r="22" stroke="#cbc1f0" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="4 3" fill="none" />
          <circle cx="44" cy="30" r="4" fill="#ece9f6" />
          <circle cx="65" cy="46" r="4" fill="#cbc1f0" />
          <circle cx="57" cy="70" r="4" fill="#d3ccf2" />
          <circle cx="31" cy="70" r="4" fill="#cbc1f0" />
          <circle cx="23" cy="46" r="4" fill="#d3ccf2" />
        </>
      );
    case "radiotherapy-2024":
      return (
        <>
          <circle cx="44" cy="52" r="18" stroke="#d3ccf2" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
          <circle cx="44" cy="52" r="9" fill="#cbc1f0" fillOpacity="0.26" stroke="#ece9f6" strokeWidth="1.4" />
          <line x1="16" y1="26" x2="39" y2="47" stroke="#cbc1f0" strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="72" y1="26" x2="49" y2="47" stroke="#cbc1f0" strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="44" y1="84" x2="44" y2="61" stroke="#d3ccf2" strokeOpacity="0.7" strokeWidth="1.5" />
        </>
      );
    case "output-trees-2024":
      return (
        <>
          <circle cx="44" cy="28" r="4.5" fill="#ece9f6" />
          <line x1="44" y1="32" x2="28" y2="50" stroke="#cbc1f0" strokeWidth="1.3" />
          <line x1="44" y1="32" x2="60" y2="50" stroke="#cbc1f0" strokeWidth="1.3" />
          <circle cx="28" cy="52" r="4" fill="#cbc1f0" />
          <circle cx="60" cy="52" r="4" fill="#cbc1f0" />
          <line x1="28" y1="56" x2="20" y2="74" stroke="#d3ccf2" strokeWidth="1.2" />
          <line x1="28" y1="56" x2="36" y2="74" stroke="#d3ccf2" strokeWidth="1.2" />
          <rect x="16" y="74" width="56" height="8" rx="2" fill="#cbc1f0" fillOpacity="0.18" stroke="#ece9f6" strokeOpacity="0.6" strokeWidth="1" />
        </>
      );
    case "copilot-2024":
      return (
        <>
          <rect x="16" y="24" width="38" height="18" rx="5" fill="#cbc1f0" fillOpacity="0.18" stroke="#cbc1f0" strokeWidth="1.3" />
          <rect x="34" y="48" width="38" height="18" rx="5" fill="#ece9f6" fillOpacity="0.14" stroke="#ece9f6" strokeWidth="1.3" />
          <path d="M20 79 C30 70, 52 76, 68 68" stroke="#d3ccf2" strokeWidth="1.5" fill="none" />
        </>
      );
    case "last-mile-2023":
      return (
        <>
          <rect x="15" y="22" width="24" height="24" rx="4" fill="#cbc1f0" fillOpacity="0.12" stroke="#cbc1f0" strokeOpacity="0.5" strokeWidth="1.1" />
          <rect x="49" y="54" width="24" height="24" rx="4" fill="#cbc1f0" fillOpacity="0.12" stroke="#cbc1f0" strokeOpacity="0.5" strokeWidth="1.1" />
          <path d="M22 30 L32 38 L27 42 L56 62 L66 66 L58 72" stroke="#ece9f6" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="30" r="2.5" fill="#ece9f6" />
          <circle cx="58" cy="72" r="2.5" fill="#cbc1f0" />
        </>
      );
    case "ce-ocl-2022":
    default:
      return (
        <>
          <path d="M18 76 C30 44, 54 62, 70 26" stroke="#cbc1f0" strokeWidth="1.5" fill="none" />
          <circle cx="28" cy="36" r="3.5" fill="#d3ccf2" fillOpacity="0.8" />
          <circle cx="34" cy="48" r="2.5" fill="#d3ccf2" fillOpacity="0.45" />
          <path d="M31 38 L55 56" stroke="#ece9f6" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="58" cy="58" r="4" fill="#ece9f6" />
        </>
      );
  }
}

export default function PaperThumbnail({ id, featured }: Props) {
  return (
    <div
      className={
        featured ? "paper-thumb paper-thumb-featured" : "paper-thumb"
      }
      aria-hidden="true"
    >
      <svg viewBox="0 0 88 104" width="88" height="104" fill="none">
        <line
          x1="14"
          y1="12"
          x2="74"
          y2="12"
          stroke="#ffffff"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        {renderGraphic(id)}
      </svg>
    </div>
  );
}
