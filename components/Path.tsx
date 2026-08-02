import { ResumeData } from "@/types/resume";
import { iconForRole } from "@/lib/iconMap";
import { Milestone } from "./Milestone";
import { MilestoneMotion } from "./MilestoneMotion";
import { CivicMilestone } from "./CivicMilestone";

function Dot({ side, glow }: { side: "left" | "right"; glow?: boolean }) {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
      <div
        className={`w-4 h-4 rounded-full border-2 border-[#B07D3A] bg-gradient-to-br from-[#E8DFC8] to-[#B07D3A] ${
          glow ? "shadow-lg shadow-[#B07D3A]/40 scale-125" : ""
        }`}
      />
    </div>
  );
}

function ZigConnector({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative h-16 flex items-center justify-center">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B07D3A]/60 via-[#B07D3A]/30 to-[#B07D3A]/60" />
      <div className="absolute left-1/2 -translate-x-1/2 text-[#D4C9A8] text-xs">↓</div>
    </div>
  );
}

interface PathStop {
  side: "left" | "right";
  node: React.ReactNode;
  glow?: boolean;
}

export function Path({ resume }: { resume: ResumeData }) {
  const stops: PathStop[] = [];

  // Experience entries — zigzag, with Civic inserted after Career Break
  resume.experience.forEach((exp, i) => {
    const side: "left" | "right" = stops.length % 2 === 0 ? "right" : "left";
    const Icon = iconForRole(exp.role + " " + exp.company);
    stops.push({
      side,
      glow: exp.emphasis === "now",
      node: (
        <Milestone
          title={exp.role}
          meta={`${exp.company} · ${exp.start}–${exp.end}`}
          bullets={exp.bullets}
          Icon={Icon}
          emphasis={exp.emphasis}
          side={side}
        />
      ),
    });

    // Insert Civic section immediately after Career Break (emphasis === "now")
    if (exp.emphasis === "now" && resume.civic && resume.civic.length > 0) {
      const civicSide: "left" | "right" = stops.length % 2 === 0 ? "right" : "left";
      stops.push({
        side: civicSide,
        node: <CivicMilestone civic={resume.civic} side={civicSide} />,
      });
    }
  });

  return (
    <section id="journey" className="py-24 bg-[#F5EFE0]">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="text-[#B07D3A] text-sm font-medium tracking-[0.2em] uppercase mb-4">
            The Road
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1C1917]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            My Career Journey
          </h2>
          <div className="w-16 h-0.5 bg-[#B07D3A] mx-auto mt-6" />
        </div>

        {/* Zigzag path */}
        <div className="relative">
          {/* Central spine */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B07D3A]/10 via-[#B07D3A]/40 to-[#B07D3A]/10 -translate-x-1/2" />

          <div className="space-y-0">
            {stops.map((stop, i) => (
              <div key={i}>
                {/* Dot on the spine */}
                <div className="relative hidden md:block h-0">
                  <Dot side={stop.side} glow={stop.glow} />
                </div>

                {/* Milestone card — alternating sides */}
                <div className="md:grid md:grid-cols-2 md:gap-16 relative py-8">
                  {stop.side === "left" ? (
                    <>
                      <MilestoneMotion side="left">
                        {stop.node}
                      </MilestoneMotion>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <MilestoneMotion side="right">
                        {stop.node}
                      </MilestoneMotion>
                    </>
                  )}
                </div>

                {/* Connector arrow between stops */}
                {i < stops.length - 1 && (
                  <ZigConnector side={stop.side} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
