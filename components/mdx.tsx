import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { Photo, Photos } from "./photos";

/**
 * Internal links go through next/link so navigation stays client side.
 * External links open in place but are marked up for screen readers.
 */
function Anchor({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

export const mdxComponents = {
  a: Anchor,
  Photos,
  Photo,
};
