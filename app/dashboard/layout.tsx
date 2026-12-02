import { HelpAssistant } from "@/components/dashboard/help-assistant";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <HelpAssistant />
    </>
  );
}
