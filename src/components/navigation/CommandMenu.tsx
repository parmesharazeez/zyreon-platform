"use client";
import { workspaceLink } from "./destination";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Search,
  ArrowRight,
  Layers,
  FileText,
  Compass,
  User,
  ExternalLink,
} from "lucide-react";
import { FOUNDER, gmailCompose } from "@/data/zyreon";

const COMMAND_ITEMS = [
  {
    group: "Agency",
    items: [
      {
        label:
          workspaceLink.href === "/demo"
            ? "Client demo"
            : "Client and admin login",
        href: workspaceLink.href,
        icon: User,
        description:
          workspaceLink.href === "/demo"
            ? "Explore a fictional workspace"
            : "Open your workspace",
      },
      {
        label: "Home",
        href: "/",
        icon: Compass,
        description: "Zyreon Brand Marketing & Growth Agency",
      },
      {
        label: "Services",
        href: "/services",
        icon: Layers,
        description: "Brand strategy, content and customer growth",
      },
      {
        label: "Selected Work",
        href: "/case-studies",
        icon: FileText,
        description: "Three example briefs and our approach",
      },
      {
        label: "Brand Diagnostic",
        href: "/contact",
        icon: ArrowRight,
        description: "Get a private recommendation",
      },
    ],
  },
  {
    group: "Editorial & Founder",
    items: [
      {
        label: "About Zyreon",
        href: "/about",
        icon: User,
        description: "Our mission and founder Parmeshar",
      },
      {
        label: "Journal",
        href: "/insights",
        icon: FileText,
        description: "Essays on brand, trust, and growth craft",
      },
      {
        label: "Parmeshar on LinkedIn",
        href: FOUNDER.linkedin,
        icon: ExternalLink,
        description: "Connect directly with the founder",
        external: true,
      },
      {
        label: `Instagram (${FOUNDER.instagramHandle})`,
        href: FOUNDER.instagram,
        icon: ExternalLink,
        description: "Follow Zyreon creative & brand updates",
        external: true,
      },
      {
        label: `Email (${FOUNDER.email})`,
        href: gmailCompose(),
        icon: ExternalLink,
        description: "Open a new message in Gmail",
        external: true,
      },
    ],
  },
];

export default function CommandMenu({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!isOpen);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onOpenChange]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-28 px-4">
      <div
        onClick={() => onOpenChange(false)}
        className="absolute inset-0 bg-[rgba(18,18,16,0.36)] backdrop-blur-xs"
      />

      <div className="relative w-full max-w-xl bg-[var(--paper)] border border-[var(--rule-strong)] shadow-2xl overflow-hidden rounded-[18px]">
        <Command>
          <div className="flex items-center px-4 py-3.5 border-b border-[var(--rule)]">
            <Search className="text-[var(--muted)] mr-3 shrink-0" size={18} />
            <Command.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              className="bg-transparent border-none outline-none text-[var(--ink)] text-base w-full placeholder:text-[var(--faint)]"
              placeholder="Jump to services, work, about, or diagnostic..."
            />
            <span className="px-2 py-0.5 border border-[var(--rule-strong)] font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
              ESC
            </span>
          </div>

          <Command.List className="p-2 max-h-[60vh] overflow-y-auto">
            <Command.Empty className="py-10 text-center text-sm text-[var(--muted)] font-mono">
              No matching page found.
            </Command.Empty>
            {COMMAND_ITEMS.map((group) => (
              <Command.Group
                key={group.group}
                heading={group.group}
                className="mb-3 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.1em] [&_[cmdk-group-heading]]:text-[var(--muted)]"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.href}
                    value={`${item.label} ${item.description}`}
                    onSelect={() => {
                      if ("external" in item && item.external) {
                        window.open(item.href, "_blank", "noopener,noreferrer");
                      } else {
                        router.push(item.href);
                      }
                      onOpenChange(false);
                      setQuery("");
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[var(--ink)] aria-selected:bg-[var(--stone)] hover:bg-[var(--stone)] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 border border-[var(--rule)] bg-[var(--paper)] text-[var(--accent)]">
                        <item.icon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{item.label}</div>
                        <div className="text-xs text-[var(--muted)]">
                          {item.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors"
                    />
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
          <div className="px-4 py-2.5 border-t border-[var(--rule)] bg-[var(--stone)]/60 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
            <span>↑↓ Navigate &middot; ↵ Open</span>
            <span>ESC Close</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
