import { FOUNDER } from '@/data/zyreon';

interface EmailLinkProps {
  className?: string;
  label?: string;
}

export default function EmailLink({ className, label = FOUNDER.email }: EmailLinkProps) {
  return (
    <a
      href={FOUNDER.gmailHref}
      target="_blank"
      rel="noopener noreferrer"
      title={`Compose email to ${FOUNDER.email} in Gmail`}
      className={className}
    >
      {label}
    </a>
  );
}
