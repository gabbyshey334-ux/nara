"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getCurrentUser, type User } from "@/lib/api/auth";
import { getProfile, type BusinessProfile } from "@/lib/api/profile";
import { NaraLogo } from "@/components/ui";

type Session = {
  user: User;
  profile: BusinessProfile;
  setProfile: (p: BusinessProfile) => void;
};

const SessionContext = createContext<Session | null>(null);

export function useSession() {
  const s = useContext(SessionContext);
  if (!s) throw new Error("useSession must be used inside <AppShell>");
  return s;
}

const icon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type NavItem = {
  href: string;
  /** Sidebar label, as named in the founder's brief. */
  label: string;
  /** Short label for the phone tab bar. Items without one live in the More sheet only. */
  tab?: string;
  /** The screen exists but the feature is not available yet. */
  soon?: boolean;
  svg: ReactNode;
};

export const NAV: NavItem[] = [
  {
    href: "/dashboard",
    label: "Overview",
    tab: "Overview",
    svg: <path {...icon} d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z" />,
  },
  {
    href: "/create",
    label: "Create Content",
    tab: "Create",
    svg: <path {...icon} d="M12 5v14M5 12h14" />,
  },
  {
    href: "/rescue",
    label: "Content Rescue",
    soon: true,
    svg: (
      <>
        <circle {...icon} cx="12" cy="12" r="8" />
        <circle {...icon} cx="12" cy="12" r="3" />
        <path {...icon} d="M6.3 6.3l3.6 3.6M14.1 14.1l3.6 3.6M17.7 6.3l-3.6 3.6M9.9 14.1l-3.6 3.6" />
      </>
    ),
  },
  {
    href: "/showcase",
    label: "Nara Showcase",
    soon: true,
    svg: (
      <>
        <rect {...icon} x="4" y="5" width="16" height="14" rx="2" />
        <path {...icon} d="M4 15l4-4 4 4 3-3 5 5" />
        <circle {...icon} cx="15.5" cy="9.5" r="1.2" />
      </>
    ),
  },
  {
    href: "/brand-memory",
    label: "Brand Memory",
    tab: "Memory",
    svg: (
      <>
        <path {...icon} d="M12 4a3 3 0 00-3 3 3 3 0 00-3 3c0 1 .4 1.8 1 2.4A3 3 0 006 15a3 3 0 003 3 3 3 0 003 2V4z" />
        <path {...icon} d="M12 4a3 3 0 013 3 3 3 0 013 3c0 1-.4 1.8-1 2.4.6.6 1 1.5 1 2.6a3 3 0 01-3 3 3 3 0 01-3 2" />
      </>
    ),
  },
  {
    href: "/history",
    label: "Content History",
    tab: "History",
    svg: (
      <>
        <circle {...icon} cx="12" cy="12" r="8" />
        <path {...icon} d="M12 8v4l3 2" />
      </>
    ),
  },
  {
    href: "/billing",
    label: "My Plan",
    svg: (
      <>
        <rect {...icon} x="3" y="6" width="18" height="13" rx="2" />
        <path {...icon} d="M3 10h18M7 15h3" />
      </>
    ),
  },
  {
    href: "/settings",
    label: "Settings",
    svg: (
      <>
        <circle {...icon} cx="12" cy="12" r="3" />
        <path {...icon} d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      </>
    ),
  },
];

/* Phone tab bar: two tabs, Create in the middle, one tab, then More. */
const TAB_ORDER = ["/dashboard", "/history", "/create", "/brand-memory"];
const TABS = TAB_ORDER.map((h) => NAV.find((n) => n.href === h)!);

const STREAK_ICON = (
  <path {...icon} d="M12 3c.6 3 2.1 4.3 3.4 5.8C16.7 10.3 17.5 11.8 17.5 14a5.5 5.5 0 0 1-11 0c0-1.6.6-2.9 1.5-4 .3 1.2.9 2 1.8 2.5C9.5 9 10.3 5.7 12 3Z" />
);

export function SoonTag() {
  return <span className="ml-auto rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-muted uppercase">Soon</span>;
}

function Initials({ name }: { name: string }) {
  const letters = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="grid size-9 place-items-center rounded-full bg-primary-100 text-sm font-medium text-primary-700">
      {letters}
    </span>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<Omit<Session, "setProfile"> | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Route guard: signed in + onboarded, otherwise send them where they belong.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      // Both are asked for at once: one after the other made every first load noticeably slower.
      const [user, profile] = await Promise.all([getCurrentUser(), getProfile().catch(() => null)]);
      if (!user) return router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      if (!user.hasProfile || !profile) return router.replace("/onboarding");
      if (!cancelled) setSession({ user, profile });
    })();
    return () => {
      cancelled = true;
    };
    // pathname intentionally excluded: guard runs once per shell mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  if (!session) return <ShellSkeleton />;

  const value: Session = {
    ...session,
    setProfile: (p) => setSession((s) => (s ? { ...s, profile: p } : s)),
  };
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <SessionContext.Provider value={value}>
      <div className="min-h-dvh bg-card lg:grid lg:grid-cols-[256px_1fr]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-surface px-4 py-5 lg:flex">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" aria-label="Nara dashboard" className="px-2">
              <NaraLogo />
            </Link>
          </div>
          <Link
            href="/create"
            className="mt-7 flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-500 text-[15px] font-medium text-white hover:bg-primary-600"
          >
            <span aria-hidden="true" className="text-lg leading-none">+</span> Create Content
          </Link>
          <nav aria-label="Main" className="mt-6 flex flex-col gap-1 overflow-y-auto">
            {NAV.filter((n) => n.href !== "/create").map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={`group flex h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-[15px] transition-[background-color,color,transform] duration-200 active:scale-[0.98] motion-reduce:transform-none ${
                  active(n.href) ? "bg-card font-medium text-navy shadow-[0_1px_0_var(--line)]" : "text-body hover:bg-card/60 hover:text-navy"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className={`transition-colors ${active(n.href) ? "text-primary-500" : "group-hover:text-primary-500"}`}>
                  {n.svg}
                </svg>
                {n.label}
                {n.soon && <SoonTag />}
              </Link>
            ))}
          </nav>
          <Link
            href="/settings"
            className="mt-auto flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-card/60"
          >
            <Initials name={session.user.name} />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{session.user.name}</span>
              <span className="block truncate text-xs text-muted">{session.profile.businessName}</span>
            </span>
          </Link>
        </aside>

        <div className="flex min-w-0 flex-col">
          {/* Mobile top bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-card/95 px-4 backdrop-blur lg:hidden">
            <Link href="/dashboard" aria-label="Nara dashboard">
              <NaraLogo />
            </Link>
            <span className="flex items-center gap-1">
              <Link href="/settings" aria-label="Account settings">
                <Initials name={session.user.name} />
              </Link>
            </span>
          </header>

          <main className="flex-1 px-4 pt-6 pb-28 sm:px-8 lg:px-10 lg:pt-10 lg:pb-16">{children}</main>

          {/* Mobile bottom tabs */}
          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
          >
            {TABS.map((n) => {
              const on = active(n.href);
              const create = n.href === "/create";
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex h-16 flex-col items-center justify-center gap-1 text-[11px] transition-transform active:scale-95 motion-reduce:transform-none ${on ? "font-medium text-navy" : "text-muted"}`}
                >
                  <span
                    className={`grid place-items-center rounded-full ${create ? "size-10 bg-primary-500 text-white shadow-[0_8px_18px_-8px_rgba(59,130,246,0.9)]" : on ? "text-primary-500" : ""}`}
                  >
                    <svg width={create ? 20 : 22} height={create ? 20 : 22} viewBox="0 0 24 24" aria-hidden="true">
                      {n.svg}
                    </svg>
                  </span>
                  {!create && n.tab}
                  {create && <span className="sr-only">{n.label}</span>}
                </Link>
              );
            })}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="more-menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] text-muted transition-transform active:scale-95 motion-reduce:transform-none"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path {...icon} d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              More
            </button>
          </nav>

          {/* Mobile "More" sheet: every screen, in the same order as the desktop sidebar. */}
          {menuOpen && (
            <div className="fixed inset-0 z-40 flex items-end lg:hidden" role="dialog" aria-modal="true" aria-label="All screens" id="more-menu">
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="absolute inset-0 animate-[fadeIn_.2s_ease] bg-ink/50 backdrop-blur-[2px]" />
              <div className="relative max-h-[86dvh] w-full animate-[sheetUp_.28s_cubic-bezier(.2,.8,.2,1)] overflow-y-auto rounded-t-3xl bg-card px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] shadow-2xl">
                <span aria-hidden="true" className="mx-auto block h-1 w-10 rounded-full bg-line" />
                <ul className="mt-3 flex flex-col gap-1">
                  {[...NAV, { href: "/streak", label: "Posting streak", svg: STREAK_ICON } as NavItem].map((n) => (
                    <li key={n.href}>
                      <Link
                        href={n.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active(n.href) ? "page" : undefined}
                        className={`flex h-12 items-center gap-3 rounded-xl px-3 text-[16px] ${active(n.href) ? "bg-surface font-medium text-navy" : "text-body"}`}
                      >
                        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className={active(n.href) ? "text-primary-500" : ""}>
                          {n.svg}
                        </svg>
                        {n.label}
                        {n.soon && <SoonTag />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </SessionContext.Provider>
  );
}

function ShellSkeleton() {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[256px_1fr]" aria-busy="true" aria-label="Loading">
      <div className="hidden border-r border-line bg-surface lg:block" />
      <div className="space-y-4 px-4 pt-10 sm:px-8 lg:px-10">
        <div className="h-9 w-1/2 animate-pulse rounded-xl bg-surface-2" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-surface-2" />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-2xl bg-surface-2" />
      </div>
    </div>
  );
}
