import {
  Award,
  Building2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Landmark,
  Megaphone,
  MonitorPlay,
  Mic,
  Plane,
  Presentation,
  Radio,
  Route,
  ShoppingBag,
  SignpostBig,
  Sparkles,
  Star,
  TrainFront,
  TrendingUp,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  rail: Route,
  plane: Plane,
  train: TrainFront,
  platform: SignpostBig,
  billboard: Presentation,
  display: MonitorPlay,
  social: Users,
  digital: MonitorPlay,
  performance: TrendingUp,
  integration: Sparkles,
  influencer: Users,
  interview: Mic,
  pr: Megaphone,
  podcast: Radio,
  personal: UserRound,
  award: Award,
  celebrity: Star,
  building: Building2,
  landmark: Landmark,
  health: HeartPulse,
  shopping: ShoppingBag,
  graduation: GraduationCap,
  cpu: Cpu,
};

export function ContentIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} strokeWidth={1.4} aria-hidden="true" />;
}
