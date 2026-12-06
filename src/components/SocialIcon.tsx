import { FaGithub, FaLinkedin, FaRegEnvelope, FaXTwitter } from "react-icons/fa6";
import type { SocialKey } from "@/data/portfolio";

const icons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  email: FaRegEnvelope,
} satisfies Record<SocialKey, unknown>;

export default function SocialIcon({ name }: { name: SocialKey }) {
  const Icon = icons[name];
  return <Icon />;
}
