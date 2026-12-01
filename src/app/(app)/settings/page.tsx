import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/ComingSoon";
import { SignOutButton } from "@/components/app/SignOutButton";

export const metadata: Metadata = { title: "Account settings · Nara" };

export default function SettingsPage() {
  return (
    <ComingSoon
      title="Account settings"
      description="Your account details and connected social accounts."
      points={[
        "Your Google account details",
        "Connect and disconnect social accounts (Pro)",
        "Download or delete your data",
      ]}
    >
      <SignOutButton />
    </ComingSoon>
  );
}
