import Link from "next/link";
import projectsData from "@/data/projects.json";

interface Project {
  id: string;
  title: string;
  url: string;
  description: string;
  toolsUsed: string[];
  date: string;
}

const projects = (projectsData as Project[]).sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export default function BuildsPage() {
  return (
    <main
      className="min-h-screen bg-[#F5EFE0] text-[#1C1917]"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="max-w-2xl mx-auto px-8 py-20">
        <Link
          href="/"
          className="text-sm text-[#B07D3A] hover:text-[#1C1917] transition-colors mb-12 inline-block"
        >
          ← back to my journey
        </Link>

        <h1
          className="text-4xl font-bold text-[#1C1917] mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          My AI Builds
        </h1>
        <p className="text-[#6B5E4A] italic mb-12 text-lg leading-relaxed">
          A growing list of what I&apos;ve made and what I&apos;ve used.
        </p>

        {projects.length === 0 ? (
          <div>
            <p className="text-[#6B5E4A] italic">More builds coming soon ✨</p>
          </div>
        ) : (
          <div className="space-y-12">
            {projects.map((project, i) => (
              <div key={project.id}>
                <h2
                  className="text-2xl font-bold text-[#1C1917] mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {project.title}
                </h2>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#B07D3A] hover:underline break-all block mb-3"
                >
                  {project.url}
                </a>
                <p className="text-[#3D3328] leading-relaxed mb-3">{project.description}</p>
                <p className="text-sm text-[#6B5E4A] italic">
                  Tools I used: {project.toolsUsed.join(", ")}
                </p>
                {i < projects.length - 1 && (
                  <hr className="border-[#D4C9A8] mt-12" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
