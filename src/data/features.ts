import { CircleDollarSign, MapPin, MonitorCheck, ShieldCheck, UserRound } from "lucide-react";

export const features = [
  {
    icon: UserRound,
    title: "Patient First",
    description: "Your comfort and satisfaction are our top priorities.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Experts",
    description: "Skilled professionals with years of experience in dental care.",
  },
  {
    icon: MonitorCheck,
    title: "Modern Technology",
    description: "We use the latest technology for precise and pain-free treatment.",
  },
  {
    icon: CircleDollarSign,
    title: "Affordable Care",
    description: "Quality dental care that fits your budget and your needs.",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "Easy to find, easy to visit. We’re right around the corner.",
  },
] as const;
