// Club list used by the home page (cover-flow, "Find your club" grid and the
// hero stats). Plain module so both server and client components can import it.
export const clubs = [
  // ==========================
  // 1. TECHNICAL CLUBS
  // ==========================
  {
    id: 1,
    name: "Aeromodelling Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Design, build, and fly! We deal with UAVs, drones, and miniaturized aircrafts, participating in technical fests across the country.",
    imageUrl: "/aeroclub.jpg",
  },
  {
    id: 2,
    name: "Astronomy Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "A hub for cosmic exploration. We organize stargazing sessions, telescope workshops, and discuss the mysteries of the universe.",
    imageUrl: "/astronomyclub.jpg",
  },
  {
    id: 3,
    name: "CAE Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Computer-Aided Engineering Club. We solve engineering problems using simulation software like ANSYS and Abaqus.",
    imageUrl: "/cae.png",
  },
  {
    id: 4,
    name: "CFA Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "The Finance and Analytics Club. We prepare students for corporate finance, algorithmic trading, and data analysis roles.",
    imageUrl: "/CFA.jpg",
  },
  {
    id: 5,
    name: "Concrete Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Exploring civil engineering and sustainable construction. We conduct workshops on structural design and concrete technology.",
    imageUrl: "/concreate.jpg",
  },
  {
    id: 6,
    name: "Electronics Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "For the hardware fanatics. We explore IoT, embedded systems, and circuit design through hands-on workshops and hackathons.",
    imageUrl: "/electronics.png",
  },
  {
    id: 7,
    name: "Cynaptics",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "The AI & ML Club. We work on neural networks, deep learning projects, and compete in Kaggle competitions.",
    imageUrl: "/cynaptics.jpg",
  },
  {
    id: 8,
    name: "GDSC",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Google Developer Student Club. We focus on Web Dev, App Dev, and Cloud Computing, empowering students with Google technologies.",
    imageUrl: "/gdsc.png",
  },
  {
    id: 9,
    name: "Gymkhana Web Team",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "The tech backbone of the institute. We develop and maintain the official websites, portals, and apps for the Gymkhana.",
    imageUrl: "/Web_Team_Logo.aeedf74e.png",
  },
  {
    id: 10,
    name: "IVDC",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Intelligent Vehicle Design Club. We design autonomous and electric concept vehicles for competitions like Formula Student.",
    imageUrl: "/ivdc.jpg",
  },
  {
    id: 11,
    name: "Metacryst",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Materials Science Club. We explore crystallography, metallurgy, and smart materials through research and experiments.",
    imageUrl: "/MetaCryst Logo1.a914f007.png",
  },
  {
    id: 12,
    name: "Programming Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "The coding hub. We focus on Competitive Programming (CP), DSA, Cybersecurity, and open-source development.",
    imageUrl: "/pclub.png",
  },
  {
    id: 13,
    name: "Quantum Computing",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "Exploring the future of computing. We study quantum algorithms, cryptography, and Qiskit implementations.",
    imageUrl: "/quantum computing.abcb2b09.jpg",
  },
  {
    id: 14,
    name: "Robotics Club",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "We build machines that move. From line followers and micromouse to humanoids and industrial arms.",
    imageUrl: "/robotics.jpg",
  },
  {
    id: 15,
    name: "Biocrats",
    category: "Technical",
    tag: "TECHNICAL",
    description:
      "The Biotech Club. We explore bioinformatics, genetic engineering, and synthetic biology through seminars and projects.",
    imageUrl: "/Biocrats.jpg",
  },

  // ==========================
  // 2. SPORTS CLUBS
  // ==========================
  {
    id: 16,
    name: "Athletics Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Run, Jump, Throw. We focus on track and field events, endurance training, and physical conditioning.",
    imageUrl: "/athletics.png",
  },
  {
    id: 17,
    name: "Aquatics Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Dive in! We conduct swimming training, water polo matches, and promote aquatic fitness.",
    imageUrl: "/aquatics.jpg",
  },
  {
    id: 18,
    name: "Badminton Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Smash it! A community for badminton lovers offering coaching, practice courts, and tournaments.",
    imageUrl: "/Badminton_club.png",
  },
  {
    id: 19,
    name: "Basketball Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Dribble and Shoot. We focus on team strategy, drills, and high-intensity inter-college matches.",
    imageUrl: "/basketball.png",
  },
  {
    id: 20,
    name: "Chess Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Checkmate. A club for strategic minds to practice tactics, openings, and compete in rapid/blitz tournaments.",
    imageUrl: "/chess.jpg",
  },
  {
    id: 21,
    name: "Cricket Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "The gentlemen's game. We host net practice, inter-batch leagues, and represent the institute in tournaments.",
    imageUrl: "/cricket.jpg",
  },
  {
    id: 22,
    name: "Football Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "The beautiful game. We focus on stamina, tactical discipline, and teamwork on the field.",
    imageUrl: "/football.jpg",
  },
  {
    id: 23,
    name: "Squash Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "High-intensity court action. We offer training for agility, reflex improvement, and friendly matches.",
    imageUrl: "/squash.png",
  },
  {
    id: 24,
    name: "Tennis Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Ace your game. Lawn tennis coaching and matches for beginners and advanced players alike.",
    imageUrl: "/tennis.jpg",
  },
  {
    id: 25,
    name: "Table Tennis Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Spin and Smash. Fast-paced ping pong action with regular practice sessions and competitions.",
    imageUrl: "/tabletennis.png",
  },
  {
    id: 26,
    name: "Volleyball Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Bump, Set, Spike. We foster teamwork and agility through regular volleyball training.",
    imageUrl: "/vollyball.png",
  },
  {
    id: 27,
    name: "Yoga Club",
    category: "Sports",
    tag: "SPORTS",
    description:
      "Mind and Body. We promote wellness through asanas, meditation, and flexibility workshops.",
    imageUrl: "/gym.jpg",
  },

  // ==========================
  // 3. CULTURAL CLUBS
  // ==========================
  {
    id: 28,
    name: "Aaina (Dramatics)",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "The Dramatics Society. We perform street plays (Nukkad), stage plays, and mimes to showcase emotions and social causes.",
    imageUrl: "/aaina_logo.png",
  },
  {
    id: 29,
    name: "Cinephiles",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "The Movie Club. A haven for cinema lovers. We organize screenings, filmmaking workshops, and movie discussions.",
    imageUrl: "/cinephiles.jpg",
  },
  {
    id: 30,
    name: "Kaizen Dance Crew",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "The official dance club. We express ourselves through Hip-hop, Contemporary, Bollywood, and Classical dance forms.",
    imageUrl: "/alphad.jpg",
  },
  {
    id: 31,
    name: "Music Club",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "For the melody makers. We are a group of vocalists and instrumentalists who jam, perform, and live for music.",
    imageUrl: "/Music.jpg",
  },
  {
    id: 32,
    name: "Kalakriti (Fine Arts)",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "The Fine Arts Club. From sketching and painting to digital art and crafting, we color the campus with creativity.",
    imageUrl: "/kalakriti.png",
  },
  {
    id: 33,
    name: "Literary Club",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "For the wordsmiths. We organize poetry slams, creative writing workshops, debates, and open mic nights.",
    imageUrl: "/literary.jpg",
  },
  {
    id: 34,
    name: "Debating Society",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "The voice of reason. We hone public speaking and argumentation skills through parliamentary debates and MUNs.",
    imageUrl: "/Debsoc.jpg",
  },
  {
    id: 35,
    name: "Mystic Hues",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "The Photography & Design Club. We capture moments through lenses and create visual stories through graphic design.",
    imageUrl: "/Mystichues.png",
  },
  {
    id: 36,
    name: "Quiz Club",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "For the trivia buffs. We conduct quizzes on general knowledge, pop culture, sports, technology, and more.",
    imageUrl: "/quiz.jpg",
  },
  {
    id: 37,
    name: "EBSB Club",
    category: "Cultural",
    tag: "CULTURAL",
    description:
      "Ek Bharat Shreshtha Bharat. We celebrate the cultural diversity of India through exchange programs and ethnic events.",
    imageUrl: "/ebsb.png",
  },
  {
    id: 38,
    name: "Gaming Club",
    category: "Cultural",
    tag: "CULTURAL", // Often considered Cultural/Recreational
    description:
      "The Esports hub. We organize competitive gaming tournaments for PC and mobile games like Valorant, CS:GO, and BGMI.",
    imageUrl: "/gaming.png",
  },
];

export const CLUB_COUNT = clubs.length;

export const CATEGORY_HREF = {
  TECHNICAL: "/club/technical",
  SPORTS: "/club/sports",
  CULTURAL: "/club/cultural",
};
