import { ResumeData, SkillCategory } from "@/types/resume";

function CategoryBlock({ category }: { category: SkillCategory }) {
  const isAI = category.label === "AI Tools";
  return (
    <div>
      <h3
        className="text-xs font-semibold tracking-[0.15em] uppercase text-[#B07D3A] mb-3"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {category.label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, i) => (
          <span
            key={i}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium ${
              isAI
                ? "bg-[#B07D3A]/15 border-[#B07D3A]/40 text-[#7A4F1A]"
                : "bg-[#F5EFE0] border-[#D4C9A8] text-[#3D3328]"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection({ resume }: { resume: ResumeData }) {
  const categories = resume.skillCategories ?? [];

  return (
    <section id="toolkit" className="bg-[#1C1917] py-20">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="text-center mb-14">
          <p className="text-[#B07D3A] text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Toolkit
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5EFE0]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            The full toolkit
          </h2>
          <div className="w-16 h-0.5 bg-[#B07D3A] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((cat, i) => (
            <CategoryBlock key={i} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
