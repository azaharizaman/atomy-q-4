import { ScaffoldPage, standardRows } from "@/features/scaffold/scaffold-page";

export default function NotificationsPage() {
  return (
    <ScaffoldPage
      title="Notifications"
      description="Notification records matching the header notification menu."
      rows={standardRows("Notifications")}
    />
  );
}
