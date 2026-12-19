import Link from "next/link";
import { PageTop, Shell } from "@/components/shell";

export default function NotFound() {
  return (
    <Shell>
      <PageTop
        title="This page does not exist"
        lede="The link may be out of date, or a note may have been renamed."
      />
      <p className="mt-8">
        <Link href="/notes">Read the notes</Link>, or{" "}
        <Link href="/">start from the home page</Link>.
      </p>
    </Shell>
  );
}
