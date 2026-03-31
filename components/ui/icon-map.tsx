import {
  Bird,
  BusFront,
  Camera,
  Eye,
  Footprints,
  HandHeart,
  HeartHandshake,
  Leaf,
  Library,
  Mail,
  MapPin,
  MessageCircle,
  MessageCircleHeart,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PartyPopper,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Shapes,
  Sparkles,
  SunMedium,
  Trees,
  Users,
  type LucideProps
} from "lucide-react";

const iconMap = {
  Bird,
  BusFront,
  Camera,
  Eye,
  Footprints,
  HandHeart,
  HeartHandshake,
  Leaf,
  Library,
  Mail,
  MapPin,
  MessageCircle,
  MessageCircleHeart,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PartyPopper,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Shapes,
  Sparkles,
  SunMedium,
  Trees,
  Users
};

interface DynamicIconProps extends LucideProps {
  name: keyof typeof iconMap | string;
}

export const DynamicIcon = ({ name, ...props }: DynamicIconProps) => {
  const Icon = iconMap[name as keyof typeof iconMap] ?? Sparkles;
  return <Icon {...props} />;
};
