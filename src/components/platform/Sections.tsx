import { useState, useRef, useEffect } from "react";
import {
  CalendarDays,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  House,
  UsersRound,
  Building2,
  Phone,
  Send,
  Folder,
  PenLine,
  ListChecks,
  MessageCircle,
  Search,
  ChartNoAxesCombined,
  CreditCard,
  X,
  FileText,
  Inbox,
  Settings,
  FolderOpen,
  Bell,
  Users,
  Shield,
  WandSparkles,
  Workflow,
  CalendarClock,
  ContactRound,
  PanelsTopLeft,
  BookOpen,
  ClipboardList,
  Plug,
  SlidersHorizontal,
  SquareStack,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Today: House,
  Home: House,
  CRM: ContactRound,
  Calls: Phone,
  Outbox: Send,
  Organisations: Building2,
  "Review queue": Inbox,
  Services: SquareStack,
  Onboarding: ClipboardList,
  "Brand hub": BookOpen,
  Project: ListChecks,
  Studio: PenLine,
  Calendar: CalendarDays,
  "Ask workspace": CircleHelp,
  Approvals: CheckCheck,
  Reports: ChartNoAxesCombined,
  Pipeline: UsersRound,
  Files: Folder,
  Messages: MessageCircle,
  Meetings: CalendarClock,
  Notifications: Bell,
  Privacy: Shield,
  Proposals: FileText,
  Billing: CreditCard,
  Team: Users,
  Integrations: Plug,
  Settings,
  Templates: PanelsTopLeft,
  "AI usage": WandSparkles,
  Jobs: Workflow,
  "Audit log": ListChecks,
};
export function Sections({
  groups,
  tab,
  go,
  count,
}: {
  groups: Record<string, string[]>;
  tab: string;
  go: (to: string) => void;
  count: number;
}) {
  const [term, filter] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const focus = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        input.current?.offsetWidth
      ) {
        event.preventDefault();
        input.current.focus();
        input.current.select();
      }
    };
    window.addEventListener("keydown", focus);
    return () => window.removeEventListener("keydown", focus);
  }, []);
  const matches = Object.values(groups)
    .flat()
    .filter((t) => t.toLowerCase().includes(term.toLowerCase().trim()));
  function open(t: string) {
    filter("");
    go(t);
  }
  function button(t: string) {
    const Icon = icons[t] || FolderOpen;
    return (
      <button
        type="button"
        key={t}
        onClick={() => open(t)}
        aria-current={tab === t ? "page" : undefined}
      >
        <Icon size={17} strokeWidth={1.7} />
        {t}
        {!!count &&
          ["Review queue", "Approvals"].includes(t) &&
          !(!groups.Workspace && t === "Approvals") && (
            <span aria-hidden className="review-count">
              {count}
            </span>
          )}
      </button>
    );
  }
  return (
    <aside className="sidebar">
      <label className="mobile-sections">
        Workspace section
        <select
          className="field"
          value={tab}
          onChange={(e) => open(e.target.value)}
        >
          {Object.entries(groups).map(([name, tabs]) => (
            <optgroup key={name} label={name}>
              {tabs.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <nav aria-label="Workspace">
        <div className="jump">
          <Search size={16} />
          <input
            type="search"
            aria-label="Find a section"
            placeholder="Find a section"
            value={term}
            ref={input}
            onKeyDown={(e) => {
              if (e.key === "Escape") filter("");
              if (e.key === "Enter" && matches[0]) open(matches[0]);
            }}
            onChange={(e) => filter(e.target.value)}
          />
          {term ? (
            <button aria-label="Clear search" onClick={() => filter("")}>
              <X size={14} />
            </button>
          ) : (
            <kbd>⌘K</kbd>
          )}
        </div>
        {term ? (
          matches.length ? (
            matches.map(button)
          ) : (
            <p className="small muted">No matching sections.</p>
          )
        ) : (
          Object.entries(groups).map(([group, tabs], index) => {
            if (index < 2)
              return (
                <div key={group} className="nav-block">
                  <p className="label">{group}</p>
                  {tabs.map(button)}
                </div>
              );
            return (
              <details key={group} open={tabs.includes(tab) || undefined}>
                <summary>
                  {index === 2 ? (
                    <FolderOpen size={17} />
                  ) : (
                    <SlidersHorizontal size={17} />
                  )}
                  {group}
                  <ChevronDown size={15} />
                </summary>
                {tabs.map(button)}
              </details>
            );
          })
        )}
      </nav>
    </aside>
  );
}
