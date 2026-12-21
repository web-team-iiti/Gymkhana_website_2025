// Placeholder achievements shown on council pages until real ones are added
// from the dashboard. Real achievements from the database always come first;
// these only fill the page up to SAMPLE_FILL_TO cards.
// To stop showing them, set SHOW_SAMPLE_ACHIEVEMENTS to false.
export const SHOW_SAMPLE_ACHIEVEMENTS = true;
export const SAMPLE_FILL_TO = 5;

const s = (key, i, title, description, date, image_url = null) => ({
  id: `sample-${key}-${i}`,
  title,
  description,
  date,
  image_url,
  sample: true,
});

const BY_COUNCIL = {
  "Science and Technology Council": [
    s("snt", 1, "Podium finish at Inter IIT Tech Meet", "Our contingent placed in the top three across hardware and software problem statements.", "2026-11-15", "/robotics.jpg"),
    s("snt", 2, "Hackathon champions", "A student team won the grand finale of a national hackathon with an accessibility tool.", "2026-08-20", "/gdsc.png"),
    s("snt", 3, "Satellite payload selected", "The astronomy and electronics clubs had a student payload selected for a high-altitude balloon launch.", "2026-03-10", "/astronomyclub.jpg"),
    s("snt", 4, "Open-source contributions", "Students were selected for global open-source programmes across ten organisations.", "2025-06-05"),
    s("snt", 5, "Robotics nationals", "The robotics club reached the national finals of a college robotics contest.", "2025-02-18"),
  ],
  "Cultural Council": [
    s("cult", 1, "Overall runners-up at Inter IIT Cultural Meet", "Strong showings in dance, dramatics and music brought home the runners-up trophy.", "2026-12-05", "/Music.jpg"),
    s("cult", 2, "Street play wins at national fest", "The dramatics club's street play took first place at a national college festival.", "2026-09-14", "/avana.png"),
    s("cult", 3, "Fine arts exhibition", "Kalakriti hosted a campus exhibition with over a hundred student works.", "2026-04-02", "/kalakriti.png"),
    s("cult", 4, "Debate championship", "The debating society won a national parliamentary debate tournament.", "2025-10-21", "/Debsoc.jpg"),
    s("cult", 5, "Short film award", "A student short film won the audience award at an inter-college film festival.", "2025-03-12"),
  ],
  "Sports Council": [
    s("sp", 1, "Medals at Inter IIT Sports Meet", "Athletes won medals in athletics, badminton and table tennis.", "2026-12-12", "/athletics.png"),
    s("sp", 2, "Cricket tournament winners", "The cricket team lifted the trophy at an inter-college tournament.", "2026-10-02", "/cricket.jpg"),
    s("sp", 3, "Football league runners-up", "The football team finished second in the regional college league.", "2026-02-25", "/football.jpg"),
    s("sp", 4, "Chess team gold", "The chess club won the team event at a state-level championship.", "2025-11-08", "/chess.jpg"),
    s("sp", 5, "New aquatics record", "A swimmer set a new institute record in the 100 m freestyle.", "2025-04-16"),
  ],
  "Academic Council": [
    s("acad", 1, "National quiz champions", "The quiz club won a national inter-college quiz.", "2026-11-01", "/quiz.jpg"),
    s("acad", 2, "Peer mentoring programme", "Over three hundred first-year students were matched with senior mentors.", "2026-08-10"),
    s("acad", 3, "Research symposium", "The council ran a student research symposium with forty paper presentations.", "2026-03-22"),
    s("acad", 4, "Course feedback drive", "Course feedback reached a record response rate across all departments.", "2025-12-04"),
  ],
  "Outreach and Alumni Council": [
    s("ou", 1, "Global alumni meet", "Alumni from many cities joined the annual meet on campus and online.", "2026-12-14", "/alumni.jpeg"),
    s("ou", 2, "Mentorship network launched", "A new network connects students with alumni mentors in industry and research.", "2026-07-19"),
    s("ou", 3, "Village outreach drive", "Volunteers ran science workshops for school students in nearby villages.", "2026-02-08"),
    s("ou", 4, "Alumni talk series", "A monthly talk series brought alumni back to share their careers.", "2025-09-12"),
  ],
};

const GENERIC = [
  s("gen", 1, "Inter-college recognition", "Students represented the institute and won recognition at a national event.", "2026-10-10"),
  s("gen", 2, "Campus initiative", "The council launched a new initiative for students across all years.", "2026-05-15"),
  s("gen", 3, "Workshop series", "A series of hands-on workshops reached hundreds of students.", "2025-11-20"),
];

// Real achievements first, then samples (newest first) up to SAMPLE_FILL_TO.
export function withSampleAchievements(councilName, real = []) {
  if (!SHOW_SAMPLE_ACHIEVEMENTS || real.length >= SAMPLE_FILL_TO) return real;
  const pool = BY_COUNCIL[councilName] ?? GENERIC;
  return [...real, ...pool.slice(0, SAMPLE_FILL_TO - real.length)];
}
