import { LucideIcon } from "lucide-react";

interface MilestoneProps {
  title: string;
  meta: string;
  bullets?: string[];
  Icon: LucideIcon;
  emphasis?: "early" | "now";
  side: "left" | "right";
  tag?: string;
}

export function Milestone({ title, meta, bullets, Icon, emphasis, side, tag }: MilestoneProps) {
  const isNow = emphasis === "now";
  const isEarly = emphasis === "early";

  // Split "Role Title (Parenthetical)" onto two lines
  const parenMatch = title.match(/^(.*?)\s+(\(.*\))$/);
  const titleMain = parenMatch ? parenMatch[1] : title;
  const titleSub = parenMatch ? parenMatch[2] : null;

  return (
    <div
      className={`relative rounded-sm border p-6 md:p-8 transition-all ${
        isNow
          ? "border-[#B07D3A] bg-gradient-to-br from-[#EDE5CF] to-[#E8DFC8] shadow-lg shadow-[#B07D3A]/20 scale-[1.02]"
          : isEarly
          ? "border-[#D4C9A8]/60 bg-[#F5EFE0]/60"
          : "border-[#D4C9A8] bg-[#F5EFE0]"
      }`}
    >
      {/* Emphasis tag */}
      {(isNow || isEarly || tag) && (
        <div className="mb-4">
          <span
            className={`inline-block text-xs font-medium tracking-[0.15em] uppercase px-3 py-1 ${
              isNow
                ? "bg-[#B07D3A] text-[#F5EFE0]"
                : "bg-[#E8DFC8] text-[#6B5E4A]"
            }`}
          >
            {tag ?? (isNow ? "where I am now" : "my early career")}
          </span>
        </div>
      )}

      {/* Icon + title */}
      <div className="flex items-start gap-4 mb-4">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
            isNow ? "bg-[#B07D3A]/20" : "bg-[#D4C9A8]/50"
          }`}
        >
          <Icon
            size={20}
            className={isNow ? "text-[#B07D3A]" : "text-[#6B5E4A]"}
            strokeWidth={1.5}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-[#6B5E4A] font-medium tracking-wide mb-1">{meta}</p>
          <h3
            className={`text-xl md:text-2xl font-bold leading-snug ${
              isEarly ? "text-[#6B5E4A]" : "text-[#1C1917]"
            }`}
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {titleMain}
            {titleSub && (
              <span className="block text-base font-medium mt-0.5 text-[#6B5E4A]">
                {titleSub}
              </span>
            )}
          </h3>
        </div>
      </div>

      {/* Bullets */}
      {bullets && bullets.length > 0 && (
        <ul className="space-y-2 mt-4 pl-2">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[#3D3328] leading-relaxed">
              <span className="mt-2 w-1 h-1 rounded-full bg-[#B07D3A] flex-shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}

      {/* Glow for "now" */}
      {isNow && (
        <div className="absolute inset-0 rounded-sm ring-1 ring-[#B07D3A]/30 pointer-events-none" />
      )}
    </div>
  );
}
