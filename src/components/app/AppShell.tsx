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

export const NAV = [
  {
    href: "/dashboard",
    label: "Home",
    long: "Dashboard",
    svg: <path {...icon} d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z" />,
  },
  {
    href: "/create",
    label: "Create",
    long: "Create story",
    svg: <path {...icon} d="M12 5v14M5 12h14" />,
  },
  {
    href: "/history",
    label: "History",
    long: "History",
    svg: (
      <>
        <circle {...icon} cx="12" cy="12" r="8" />
        <path {...icon} d="M12 8v4l3 2" />
      </>
    ),
  },
  {
    href: "/streak",
    label: "Streak",
    long: "Posting streak",
    svg: <path {...icon} d="M12 3c.6 3 2.100 4.300 3.400 5.800C16.700 10.300 17.500 11.800 17.500 14a5.500 5.500 0 0 1-11 0c0-1.600.6-2.900 1.500-4 .3 1.200.900 2 1.800 2.500C9.500 9 10.300 5.700 12 3Z" />,
  },
  {
    href: "/profile",
    label: "Profile",
    long: "Business profile",
    svg: (
      <>
        <rect {...icon} x="4" y="6" width="16" height="13" rx="2" />
        <path {...icon} d="M9 6V5a1 1 0 011-1h4a1 1 0 011 1v1M4 12h16" />
      </>
    ),
  },
  {
    href: "/billing",
    label: "Billing",
    long: "Packs & billing",
    svg: (
      <>
        <rect {...icon} x="3" y="6" width="18" height="13" rx="2" />
        <path {...icon} d="M3 10h18M7 15h3" />
      </>
    ),
  },
];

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
            <span aria-hidden="true" className="text-lg leading-none">+</span> Create story
          </Link>
          <nav aria-label="Main" className="mt-6 flex flex-col gap-1">
            {NAV.filter((n) => n.href !== "/create").map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={`flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors ${
                  active(n.href) ? "bg-card font-medium text-navy shadow-[0_1px_0_var(--line)]" : "text-body hover:bg-card/60 hover:text-navy"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className={active(n.href) ? "text-primary-500" : ""}>
                  {n.svg}
                </svg>
                {n.long}
              </Link>
            ))}
          </nav>
          <Link
            href="/settings"
            aria-current={active("/settings") ? "page" : undefined}
            className={`mt-auto flex items-center gap-3 rounded-xl p-2 hover:bg-card/60 ${active("/settings") ? "bg-card" : ""}`}
          >
            <Initials name={session.user.name} />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{session.user.name}</span>
              <span className="block truncate text-xs text-muted">Account settings</span>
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
            className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
          >
            {NAV.map((n) => {
              const on = active(n.href);
              const create = n.href === "/create";
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex h-16 flex-col items-center justify-center gap-1 text-[11px] ${on ? "font-medium text-navy" : "text-muted"}`}
                >
                  <span
                    className={`grid place-items-center rounded-full ${create ? "size-9 bg-primary-500 text-white" : on ? "text-primary-500" : ""}`}
                  >
                    <svg width={create ? 20 : 22} height={create ? 20 : 22} viewBox="0 0 24 24" aria-hidden="true">
                      {n.svg}
                    </svg>
                  </span>
                  {!create && n.label}
                  {create && <span className="sr-only">{n.label}</span>}
                </Link>
              );
            })}
          </nav>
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
