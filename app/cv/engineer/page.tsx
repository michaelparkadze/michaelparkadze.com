import type { Metadata } from "next";
import { CvPage } from "@/components/cv-page";
import { getPage } from "@/lib/content";
import { cvMetadata, cvVariants } from "@/lib/cv";
import { site } from "@/lib/site";

const variant = cvVariants.engineering;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage(variant.slug);
  return cvMetadata(variant, page?.summary ?? site.description);
}

export default function EngineeringCvPage() {
  return <CvPage variant={variant} />;
}
