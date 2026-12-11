import { socials } from "@/lib/data";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/ui/Icons";

const icons = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon,
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`socials ${className}`}>
      {socials.map((s) => {
        const Icon = icons[s.label];
        return (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Gita Interiors on ${s.label}`}>
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
