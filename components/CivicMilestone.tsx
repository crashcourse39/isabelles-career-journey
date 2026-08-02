import { Heart } from "lucide-react";
import { CivicRole } from "@/types/resume";

export function CivicMilestone({ civic, side }: { civic: CivicRole[]; side: "left" | "right" }) {
  return (
    <div className="border border-[#D4C9A8] bg-[#F5EFE0] rounded-sm p-6 md:p-8">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[#D4C9A8]/50">
          <Heart size={20} className="text-[#B07D3A]" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-xs text-[#6B5E4A] font-medium tracking-wide mb-1">Civic Leadership</p>
          <h3
            className="text-xl md:text-2xl font-bold text-[#1C1917] leading-snug"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Giving Back with Accountability
          </h3>
        </div>
      </div>
      {civic.map((role, i) => (
        <div key={i} className="mt-4">
          <p className="font-semibold text-[#1C1917] text-base">{role.role}</p>
          <p className="text-xs text-[#6B5E4A] mb-1">{role.organization} · {role.start}–{role.end}</p>
          <p className="text-xs text-[#B07D3A] italic mb-3">{role.note}</p>
          <ul className="space-y-2">
            {role.bullets.slice(0, 3).map((b, j) => (
              <li key={j} className="flex items-start gap-2 text-sm text-[#3D3328] leading-relaxed">
                <span className="mt-2 w-1 h-1 rounded-full bg-[#B07D3A] flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
