import { ScaffoldPage, standardRows } from "@/features/scaffold/scaffold-page";

export default function SupportPage() {
  return (
    <ScaffoldPage
      title="Support"
      description="Support placeholder for help desk and incident response paths."
      rows={standardRows("Support")}
    />
  );
}
