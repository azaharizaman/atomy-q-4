import { ScaffoldPage, standardRows } from "@/features/scaffold/scaffold-page";

export default function SettingsPage() {
  return (
    <ScaffoldPage
      title="Settings"
      description="Workspace settings scaffold, including the single mock-data control."
      rows={standardRows("Settings")}
    />
  );
}
