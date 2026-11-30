import type { Metadata } from "next";
import "./globals.css";
import TaskNotificationBar from "@/components/task-notification-bar";

export const metadata: Metadata = {
  title: "BlastControl | Centralised Explosives Management",
  description: "BlastControl by MattGroup — centralised explosives management, accountable movements and traceable approvals.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><TaskNotificationBar />{children}</body></html>;
}