"use client";
import { workspaceLink } from "./destination";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import CommandMenu from "./CommandMenu";

const pages = [
  ["Services", "/services"],
  ["Work", "/case-studies"],
  ["About", "/about"],
  ["Journal", "/insights"],
];
export default function Navbar() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, toggle] = useState(false);
  const [command, setCommand] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  if (["/demo", "/app", "/admin"].includes(path)) return null;
  const compact =
    ["/login", "/contact", "/diagnostic"].includes(path) ||
    path.startsWith("/invite/") ||
    path.startsWith("/diagnostic/");
  return (
    <>
      <header
        className={compact ? "mast" : "mast mast--sticky"}
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            toggle(false);
            trigger.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
        }}
      >
        <div className="frame mast-row">
          <Link href="/" onClick={() => toggle(false)} aria-label="Zyreon home">
            <Image
              src="/assets/zyreon-wordmark.png"
              width={111}
              height={23}
              alt="Zyreon"
              preload
            />
          </Link>
          {!compact && (
            <>
              <button
                ref={trigger}
                className="menu-icon"
                aria-controls="site-menu"
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => toggle(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
              <nav
                className={open ? "opened" : ""}
                aria-label="Main"
                id="site-menu"
              >
                {pages.map(([title, url]) => (
                  <Link
                    key={url}
                    href={url}
                    aria-current={
                      path === url || path.startsWith(url + "/")
                        ? "page"
                        : undefined
                    }
                    onClick={() => toggle(false)}
                  >
                    {title}
                  </Link>
                ))}
                <Link
                  className="small-login"
                  href={workspaceLink.href}
                  onClick={() => toggle(false)}
                >
                  {workspaceLink.label}
                </Link>
              </nav>
            </>
          )}
          <div className="mast-end">
            {compact ? (
              <Link href="/">Back to home</Link>
            ) : (
              <>
                <Link className="wide-login" href={workspaceLink.href}>
                  {workspaceLink.label}
                </Link>
                <Link
                  href="/contact"
                  className="btn"
                  onClick={() => toggle(false)}
                >
                  Let’s talk <ArrowUpRight size={16} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <CommandMenu isOpen={command} onOpenChange={setCommand} />
    </>
  );
}
