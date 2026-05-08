import { ScaffoldPage, standardRows } from "@/features/scaffold/scaffold-page";

export default function PrivacyPage() {
  return (
    <ScaffoldPage
      title="Privacy"
      description="Privacy placeholder for policy content and tenant data handling notes."
      rows={standardRows("Privacy")}
    />
  );
}
