import resumeData from "@/data/resume.json";
import { ResumeData } from "@/types/resume";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { StorySection } from "@/components/StorySection";
import { Path } from "@/components/Path";
import { SkillsSection } from "@/components/SkillsSection";
import { Footer } from "@/components/Footer";

const resume = resumeData as ResumeData;

export default function Home() {
  return (
    <main>
      <Nav name={resume.name} />
      <Hero resume={resume} />
      <StorySection resume={resume} />
      <Path resume={resume} />
      <SkillsSection resume={resume} />
      <Footer resume={resume} />
    </main>
  );
}
