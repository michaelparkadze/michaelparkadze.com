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
    youtube: "https://www.youtube.com/@michaelparkadze",
    steam: "https://steamcommunity.com/profiles/76561199694769716/",
    orbit:
      "https://www.team-cymru.com/press-releases/team-cymru-announces-pure-signal-tm-orbit-a-new-attack-surface-management-solution-to-transform-the-way-organizations-manage-digital-business-risk",
  },
} as const;

/**
 * Guitar covers, newest first. Embedded through youtube-nocookie, which sets no
 * tracking cookie until somebody presses play.
 */
export const covers = [
  { id: "85u0vMO068U", artist: "Halestorm", song: "I Miss The Misery" },
  { id: "namvGjCUGjc", artist: "Linkin Park", song: "Given Up" },
] as const;

