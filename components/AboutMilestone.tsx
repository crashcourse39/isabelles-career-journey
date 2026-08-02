import { Sparkles } from "lucide-react";
import { ResumeData } from "@/types/resume";

export function AboutMilestone({ resume, side }: { resume: ResumeData; side: "left" | "right" }) {
  return (
    <div className="border border-[#D4C9A8] bg-[#F5EFE0] rounded-sm p-6 md:p-8">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[#D4C9A8]/50">
          <Sparkles size={20} className="text-[#B07D3A]" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-xs text-[#6B5E4A] font-medium tracking-wide mb-1">About</p>
          <h3
            className="text-xl md:text-2xl font-bold text-[#1C1917] leading-snug"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            The story so far
          </h3>
        </div>
      </div>
      <p className="text-sm text-[#3D3328] leading-relaxed">{resume.summary}</p>
      {resume.education.map((ed, i) => (
        <p key={i} className="text-xs text-[#6B5E4A] mt-4">
          {ed.degree} in {ed.field} · {ed.school}{ed.end ? ` · ${ed.end}` : ""}
        </p>
      ))}
    </div>
  );
}
