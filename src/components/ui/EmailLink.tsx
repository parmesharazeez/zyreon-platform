import type { ReactNode } from "react";
import { FOUNDER, gmailCompose } from "@/data/zyreon";

interface EmailLinkProps {
  className?: string;
  children?: ReactNode;
  to?: string;
  subject?: string;
  body?: string;
}

export default function EmailLink({
  className,
  children,
  to = FOUNDER.email,
  subject,
  body,
}: EmailLinkProps) {
  return (
    <a
      href={gmailCompose(to, subject, body)}
      target="_blank"
      rel="noopener noreferrer"
      title={"Compose email to " + to + " in Gmail (opens in a new tab)"}
      className={className}
    >
      {children ?? to}
    </a>
  );
}
