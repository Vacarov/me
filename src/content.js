export const site = {
  name: "My name",
  role: "Role",
  intro:
    "A short line about what you do and the kind of work you want to be known for. Replace this in src/content.js.",
  nav: [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "projects", label: "Selected work" },
    { id: "contact", label: "Contact" },
  ],
  about: {
    heading: "About",
    paragraphs: [
      "A few sentences on who you are, where you work, and what you care about. This is placeholder copy until the real details are ready.",
      "Add another paragraph for background, interests, or the way you like to work. Keep it in this file so the page layout can stay as it is.",
    ],
  },
  work: {
    heading: "Work",
    roles: [
      {
        title: "Role title",
        org: "Organization",
        period: "Year — Year",
        summary:
          "What you did in this role, in one or two sentences. Swap in the real title, place, and dates later.",
      },
      {
        title: "Earlier role",
        org: "Another organization",
        period: "Year — Year",
        summary:
          "A second highlight so the list has a rhythm. Remove or add entries in the roles array.",
      },
    ],
  },
  projects: {
    heading: "Selected work",
    items: [
      {
        title: "Project name",
        meta: "Year",
        description:
          "What the project was, who it was for, and why it mattered. One short paragraph is enough.",
      },
      {
        title: "Another project",
        meta: "Year",
        description:
          "A second piece of work. Link, stack, or outcome can go here once you have the details.",
      },
      {
        title: "A third project",
        meta: "Year",
        description:
          "Optional. Delete this card if two is enough, or add more objects to the items array.",
      },
    ],
  },
  games: [
    {
      slug: "knight-move",
      title: "Knight Move",
      players: "One player",
      summary: "Ride one knight through every square. A square, once left, stays closed.",
    },
    {
      slug: "set-show-bet",
      title: "Set Show & Bet",
      players: "Two players",
      summary:
        "Two devices, hidden cups, then seven reveals. The higher coin takes the round.",
    },
  ],
  contact: {
    heading: "Contact",
    line: "A line about how you prefer to be reached.",
    email: "you@example.com",
    links: [
      { label: "Email", href: "mailto:you@example.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/" },
      { label: "GitHub", href: "https://github.com/" },
    ],
  },
}
