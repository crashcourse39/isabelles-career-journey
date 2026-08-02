import { Layers } from "lucide-react";

export function SkillsMilestone({ skills, side }: { skills: string[]; side: "left" | "right" }) {
  return (
    <div className="border border-[#D4C9A8] bg-[#F5EFE0] rounded-sm p-6 md:p-8">
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[#D4C9A8]/50">
          <Layers size={20} className="text-[#B07D3A]" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-xs text-[#6B5E4A] font-medium tracking-wide mb-1">Skills & Tools</p>
          <h3
            className="text-xl md:text-2xl font-bold text-[#1C1917] leading-snug"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            The full toolkit
          </h3>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span
            key={i}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium ${
              skill === "Claude Code" || skill === "vibe coding"
                ? "bg-[#B07D3A]/15 border-[#B07D3A]/40 text-[#7A4F1A]"
                : "bg-[#E8DFC8] border-[#D4C9A8] text-[#3D3328]"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
