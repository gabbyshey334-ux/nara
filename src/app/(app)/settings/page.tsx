import type { Metadata } from "next";
import { SignOutButton } from "@/components/app/SignOutButton";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { AppearanceSettings } from "@/components/theme/ThemeControls";

export const metadata: Metadata = { title: "Account settings · Nara" };

const NEXT = ["Your personal and business details", "Connect and disconnect social accounts (Pro)", "Download or delete your data"];

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-[760px]">
      <h1 className="text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Account settings</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">Appearance, notifications, your account details and connected social accounts.</p>

      <div className="mt-8 flex flex-col gap-6">
        <AppearanceSettings />
        <NotificationSettings />

        <section className="rounded-2xl bg-surface p-6 sm:p-8">
          <p className="font-mono text-[12px] text-muted uppercase">Coming next</p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {NEXT.map((p) => (
              <li key={p} className="flex gap-2.5 text-[15px]">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-500" />
                {p}
              </li>
            ))}
          </ul>
          <SignOutButton />
        </section>
      </div>
    </div>
  );
}
