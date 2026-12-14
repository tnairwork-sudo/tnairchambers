import type { Metadata } from "next";
import FormationPage from "@/components/FormationPage";
import { delawareFormation } from "@/lib/delaware-company-formation";
import { formationMetadata } from "@/lib/formation-seo";

export const metadata: Metadata = formationMetadata(delawareFormation);

export default function DelawareCompanyFormationPage() {
  return <FormationPage data={delawareFormation} />;
}
