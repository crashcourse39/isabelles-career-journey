import { ResumeData } from "@/types/resume";

export function Hero({ resume }: { resume: ResumeData }) {
  const [headlinePrimary, headlineSecondary] = resume.headline.includes(" · ")
    ? resume.headline.split(" · ")
    : [resume.headline, null];

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-[#1C1917] via-[#2C2318] to-[#3A2E1A]">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_#B07D3A_0%,_transparent_60%)]" />
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_bottom_left,_#F5EFE0_0%,_transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full pt-24 pb-20 relative z-10">
        {/* Name */}
        <h1
          className="text-6xl md:text-8xl font-black text-[#F5EFE0] leading-none tracking-tight mb-8"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {resume.name}
        </h1>

        {/* Divider */}
        <div className="w-24 h-0.5 bg-[#B07D3A] mb-8" />

        {/* Headline — two lines */}
        <h2
          className="text-2xl md:text-3xl font-medium text-[#E8DFC8] max-w-4xl leading-relaxed mb-10"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
        >
          {headlinePrimary}
          {headlineSecondary && (
            <>
              <br />
              {headlineSecondary}
            </>
          )}
        </h2>

        {/* Summary */}
        <p className="text-lg text-[#C4B896] max-w-3xl leading-relaxed mb-12" style={{ fontFamily: "var(--font-inter)" }}>
          {resume.summary}
        </p>

        {/* CTA */}
        <div className="flex flex-wrap gap-4">
          {resume.links?.linkedin && (
            <a
              href={resume.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B07D3A] text-[#F5EFE0] font-medium rounded-none hover:bg-[#9A6B2E] transition-colors text-sm tracking-wide"
            >
              Connect on LinkedIn
            </a>
          )}
          {resume.links?.email && (
            <a
              href={`mailto:${resume.links.email}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#E8DFC8]/40 text-[#E8DFC8] font-medium rounded-none hover:border-[#B07D3A] hover:text-[#B07D3A] transition-colors text-sm tracking-wide"
            >
              Get in touch
            </a>
          )}
          <a
            href="#journey"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#E8DFC8]/40 text-[#E8DFC8] font-medium rounded-none hover:border-[#B07D3A] hover:text-[#B07D3A] transition-colors text-sm tracking-wide"
          >
            See my journey ↓
          </a>
          <a
            href="#toolkit"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#E8DFC8]/40 text-[#E8DFC8] font-medium rounded-none hover:border-[#B07D3A] hover:text-[#B07D3A] transition-colors text-sm tracking-wide"
          >
            The full toolkit ↓
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F5EFE0] to-transparent" />
    </section>
  );
}
