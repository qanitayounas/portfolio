import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/data/site";

type Props = { className?: string; label?: string };

/**
 * Downloads the CV from /public/resume.pdf once `profile.resumeAvailable` is true.
 * Until then it points visitors to the contact section instead of a 404.
 */
export function ResumeButton({ className = "", label = "Resume" }: Props) {
  if (!profile.resumeAvailable) {
    return (
      <a href="#contact" className={className} title="Resume available on request">
        <span>Resume on request</span>
      </a>
    );
  }

  return (
    <a
      href={profile.resumeUrl}
      download="Qanita-Binte-Younas-Resume.pdf"
      className={className}
      aria-label={`Download ${label} (PDF)`}
    >
      <ArrowDownToLine className="size-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
