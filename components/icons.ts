import {
  Baby,
  Cross,
  HandHeart,
  HeartHandshake,
  Megaphone,
  Music,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export const ministryIcons: Record<string, LucideIcon> = {
  "Sunday School": Baby,
  "Youth Ministry": Sparkles,
  "Women’s Fellowship": Users,
  "Men’s Fellowship": Users,
  "Choir and Worship": Music,
  "Prayer Team": HandHeart,
  "Evangelism and Outreach": Megaphone,
  "Compassion Ministry": HeartHandshake,
};

export const fallbackIcon: LucideIcon = Cross;
