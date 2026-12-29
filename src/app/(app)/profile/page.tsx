import { redirect } from "next/navigation";

/** The business profile is now the Brand Memory screen. Old links still land in the right place. */
export default function ProfilePage() {
  redirect("/brand-memory");
}
