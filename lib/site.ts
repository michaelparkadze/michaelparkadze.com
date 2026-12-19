export const site = {
  name: "Michael Parkadze",
  url: "https://michaelparkadze.com",
  description:
    "Full-stack engineer in Tel Aviv. Seven years building production software, most of it in cybersecurity. Notes, CV, and consulting.",
  email: "michael@parkadze.com",
  location: "Tel Aviv, Israel",
  links: {
    github: "https://github.com/michaelparkadze",
    linkedin: "https://www.linkedin.com/in/michaelparkadze/",
    gridline: "https://gridline.studio",
    source: "https://github.com/michaelparkadze/michaelparkadze.com",
  },
} as const;

export const nav = [
  { href: "/notes", label: "Notes" },
  { href: "/cv", label: "CV" },
  { href: "/consulting", label: "Consulting" },
] as const;
