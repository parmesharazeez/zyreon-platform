"use client";
import { workspaceLink } from "./destination";
import EmailLink from "@/components/ui/EmailLink";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FOUNDER } from "@/data/zyreon";
export default function Footer() {
  const path = usePathname().replace(/\/$/, "") || "/";
  if (
    ["/demo", "/admin", "/app", "/login", "/contact", "/diagnostic"].includes(
      path,
    ) ||
    path.startsWith("/invite/") ||
    path.startsWith("/diagnostic/")
  )
    return null;
  return (
    <footer className="end">
      <div className="frame">
        <div className="end-top">
          <div>
            <Link href="/">
              <Image
                src="/assets/zyreon-wordmark.png"
                width={112}
                height={23}
                alt="Zyreon"
              />
            </Link>
            <EmailLink />
          </div>
          <div>
            <Link href="/services">Services</Link>
            <Link href="/case-studies">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/insights">Journal</Link>
          </div>
          <div>
            <Link href="/contact">Start a project</Link>
            <Link href={workspaceLink.href}>{workspaceLink.label}</Link>
            <a href={FOUNDER.instagram}>
              Instagram <ArrowUpRight size={14} />
            </a>
            <a href={FOUNDER.linkedin}>
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="end-base">
          <span>© {new Date().getFullYear()} Zyreon</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
