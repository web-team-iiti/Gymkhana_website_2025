// Display data for the five councils (muted accent, logo, club page), keyed by
// the council name stored in the database. Used by the events search and the
// council detail page. Same values as the home page "Our councils" section.
export const COUNCIL_META = {
  "Science and Technology Council": {
    color: "#1f7a4d",
    logo: "/snt.jpg",
    clubsHref: "/club/technical",
    clubsLabel: "Technical clubs",
  },
  "Academic Council": { color: "#a66a00", logo: "/acad.jpg" },
  "Sports Council": {
    color: "#1e6fb8",
    logo: "/gym.jpg",
    clubsHref: "/club/sports",
    clubsLabel: "Sports clubs",
  },
  "Cultural Council": {
    color: "#b33a3a",
    logo: "/cult.jpg",
    clubsHref: "/club/cultural",
    clubsLabel: "Cultural clubs",
  },
  "Outreach and Alumni Council": { color: "#6b3fa0", logo: "/alumni.jpeg" },
};

export const councilMeta = (name = "", fallbackColor = "#164da0") =>
  COUNCIL_META[name] ?? { color: fallbackColor || "#164da0", logo: null };
