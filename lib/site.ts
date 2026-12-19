export const site = {
  name: "Michael Parkadze",
  url: "https://michaelparkadze.com",
  description:
    "Engineer and founder. Nine years building software, most of it security products. Blog, notes, and CV.",
  email: "michael@parkadze.com",
  location: "Tel Aviv, Israel",
  links: {
    github: "https://github.com/michaelparkadze",
    linkedin: "https://www.linkedin.com/in/michaelparkadze/",
    gridline: "https://gridline.studio",
    source: "https://github.com/michaelparkadze/michaelparkadze.com",
    orbit:
      "https://www.team-cymru.com/press-releases/team-cymru-announces-pure-signal-tm-orbit-a-new-attack-surface-management-solution-to-transform-the-way-organizations-manage-digital-business-risk",
  },
} as const;

export const nav = [
  { href: "/blog", label: "Blog" },
  { href: "/notes", label: "Notes" },
  { href: "/cv", label: "CV" },
] as const;

/**
 * Guitar covers, newest first. The section on the home page renders only when
 * this has something in it.
 */
export const covers: { href: string; title: string; year: string }[] = [];
