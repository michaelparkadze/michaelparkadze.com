import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx";

const prettyCodeOptions: PrettyCodeOptions = {
  // Both themes are emitted at build time and selected in CSS, so code blocks
  // follow the operating system's colour scheme with no JavaScript.
  theme: { light: "github-light", dark: "github-dark-dimmed" },
  keepBackground: false,
};

export async function renderMdx(source: string) {
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
      },
    },
  });

  return content;
}
