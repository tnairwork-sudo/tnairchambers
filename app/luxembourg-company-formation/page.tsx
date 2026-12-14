import type { Metadata } from "next";
import FormationPage from "@/components/FormationPage";
import { formationMetadata } from "@/lib/formation-seo";
import { luxembourgFormation } from "@/lib/luxembourg-company-formation";

export const metadata: Metadata = formationMetadata(luxembourgFormation);

export default function LuxembourgCompanyFormationPage() {
  return <FormationPage data={luxembourgFormation} />;
}
