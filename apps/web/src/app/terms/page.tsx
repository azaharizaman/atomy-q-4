import { ScaffoldPage, standardRows } from "@/features/scaffold/scaffold-page";

export default function TermsPage() {
  return (
    <ScaffoldPage
      title="Terms"
      description="Terms placeholder for legal and acceptable-use content."
      rows={standardRows("Terms")}
    />
  );
}
