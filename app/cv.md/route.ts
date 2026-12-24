import { cvMarkdownResponse, cvVariants } from "@/lib/cv";

export const dynamic = "force-static";

export async function GET() {
  return cvMarkdownResponse(cvVariants.engineering);
}
