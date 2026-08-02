import { ResumeData } from "@/types/resume";

export function Footer({ resume }: { resume: ResumeData }) {
  return (
    <footer className="bg-[#1C1917] text-[#E8DFC8] py-12">
      <div className="max-w-7xl mx-auto px-8 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <p
            className="text-lg font-bold text-[#F5EFE0] mb-1"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {resume.name}
          </p>
          <p className="text-sm text-[#C4B896]">{resume.headline}</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          {resume.links?.linkedin && (
            <a
              href={resume.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B07D3A] hover:text-[#E8DFC8] transition-colors"
            >
              LinkedIn
            </a>
          )}
          {resume.links?.github && (
            <a
              href={resume.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B07D3A] hover:text-[#E8DFC8] transition-colors"
            >
              GitHub
            </a>
          )}
          {resume.links?.email && (
            <a
              href={`mailto:${resume.links.email}`}
              className="text-[#B07D3A] hover:text-[#E8DFC8] transition-colors"
            >
              {resume.links.email}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
