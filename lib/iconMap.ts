import {
  Megaphone,
  Palette,
  Code,
  TrendingUp,
  GraduationCap,
  Compass,
  LineChart,
  Stethoscope,
  Settings,
  Rocket,
  PenTool,
  Search,
  Sparkles,
  Scale,
  Briefcase,
  Heart,
  Users,
} from "lucide-react";
import { LucideIcon } from "lucide-react";

const roleMap: Record<string, LucideIcon> = {
  marketing: Megaphone,
  design: Palette,
  engineer: Code,
  engineering: Code,
  tech: Code,
  developer: Code,
  software: Code,
  sales: TrendingUp,
  teach: GraduationCap,
  education: GraduationCap,
  product: Compass,
  finance: LineChart,
  treasury: LineChart,
  treasurer: LineChart,
  accounting: LineChart,
  health: Stethoscope,
  medical: Stethoscope,
  operations: Settings,
  ops: Settings,
  "chief of staff": Rocket,
  founder: Rocket,
  startup: Rocket,
  writing: PenTool,
  content: PenTool,
  research: Search,
  legal: Scale,
  law: Scale,
  patent: Scale,
  attorney: Scale,
  hr: Users,
  people: Users,
  recruiting: Users,
  talent: Users,
  volunteer: Heart,
  civic: Heart,
};

export function iconForRole(role: string): LucideIcon {
  const lower = role.toLowerCase();
  for (const [keyword, icon] of Object.entries(roleMap)) {
    if (lower.includes(keyword)) return icon;
  }
  return Sparkles;
}
