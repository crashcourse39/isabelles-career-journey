import { ResumeData } from "@/types/resume";

export function StorySection({ resume }: { resume: ResumeData }) {
  const paragraphs = resume.storyParagraphs;
  if (!paragraphs || paragraphs.length === 0) return null;

  return (
    <section className="bg-[#E8DFC8] py-20">
      <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
        <p className="text-[#B07D3A] text-sm font-medium tracking-[0.2em] uppercase mb-6">
          The Story So Far
        </p>
        <div className="space-y-6 max-w-4xl mx-auto text-left">
          {paragraphs.map((p, i) =>
            p.bold ? (
              <p
                key={i}
                className="text-lg md:text-xl text-[#1C1917] leading-relaxed font-bold"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {p.text}
              </p>
            ) : (
              <p
                key={i}
                className="text-lg md:text-xl text-[#1C1917] leading-relaxed"
                style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
              >
                {p.text}
              </p>
            )
          )}
        </div>
        <div className="w-16 h-0.5 bg-[#B07D3A] mx-auto mt-10" />
      </div>
    </section>
  );
}
