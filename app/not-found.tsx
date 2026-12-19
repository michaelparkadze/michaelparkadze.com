import Link from "next/link";
import { Shell } from "@/components/shell";

export default function NotFound() {
  return (
    <Shell>
      <h1 className="text-2xl">This page does not exist</h1>
      <p className="mt-3 max-w-[34rem] text-ink-muted">
        The link may be out of date, or the note may have been renamed.
      </p>
      <p className="mt-6">
        <Link href="/notes">Read the notes</Link>, or{" "}
        <Link href="/">start from the home page</Link>.
      </p>
    </Shell>
  );
}
