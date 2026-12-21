-- Public club directory and office bearers.
-- The club pages, the home page clubs section and the Members page read from
-- these tables. Until this runs they fall back to data/directoryFallback.js.
-- Run once in the Supabase SQL Editor (paste the whole file and press Run).
-- Safe to run again: tables use IF NOT EXISTS and the seed skips rows that exist.
--
-- These are separate from the existing "clubs" table used by the dashboards,
-- so nothing in the portal changes.

CREATE TABLE IF NOT EXISTS site_clubs (
  id                SERIAL PRIMARY KEY,
  category          TEXT NOT NULL CHECK (category IN ('technical', 'cultural', 'sports')),
  name              TEXT NOT NULL,
  logo_url          TEXT,          -- path under /public (e.g. /robotics.jpg) or a full https URL
  description       TEXT,          -- shown on the club category page
  short_description TEXT,          -- shown on the home page cards (falls back to description)
  sort_order        INTEGER NOT NULL DEFAULT 0,
  is_active         BOOLEAN NOT NULL DEFAULT TRUE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (category, name)
);

CREATE TABLE IF NOT EXISTS site_club_heads (
  id            SERIAL PRIMARY KEY,
  category      TEXT NOT NULL CHECK (category IN ('technical', 'cultural', 'sports')),
  club_name     TEXT NOT NULL,     -- matched loosely to site_clubs.name (e.g. "Robotics" -> "Robotics Club")
  name          TEXT NOT NULL,
  role          TEXT,
  photo_url     TEXT,
  instagram_url TEXT,
  linkedin_url  TEXT,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (category, club_name, name)
);

CREATE TABLE IF NOT EXISTS office_bearers (
  id           SERIAL PRIMARY KEY,
  position     TEXT NOT NULL CHECK (position IN ('president', 'general_secretary')),
  name         TEXT NOT NULL,
  role         TEXT,               -- e.g. "President", "General Secretary"
  portfolio    TEXT NOT NULL,      -- e.g. "Science and Technology"
  photo_url    TEXT,               -- path under /public or a full https URL
  email        TEXT,
  linkedin_url TEXT,
  quote        TEXT,               -- president spotlight only
  quote_by     TEXT,
  summary      TEXT,
  tone         TEXT,               -- card colour class, e.g. bg-snt, bg-cult
  tenure       TEXT,               -- e.g. "2025-26"
  sort_order   INTEGER NOT NULL DEFAULT 0,
  is_active    BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (position, portfolio)
);

-- Block the public Supabase API from these tables; the site reads them through
-- DATABASE_URL as the table owner, which RLS does not restrict.
ALTER TABLE site_clubs      ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_club_heads ENABLE ROW LEVEL SECURITY;
ALTER TABLE office_bearers  ENABLE ROW LEVEL SECURITY;

-- Seed: the lists that were hardcoded in the pages.
INSERT INTO site_clubs (category, name, logo_url, description, short_description, sort_order) VALUES
  ('technical', 'Aeromodelling Club', '/aeroclub.jpg', 'A group of enthusiastic people who love to make UAVs. We deal with designing, building, and flying miniaturized aircraft. The club participates in various technical fests and competitions across the country.', 'Design, build, and fly! We deal with UAVs, drones, and miniaturized aircrafts, participating in technical fests across the country.', 1),
  ('technical', 'Astronomy Club', '/astronomyclub.jpg', 'A hub of cosmic exploration open to everyone with curiosity about the universe. We offer stargazing sessions, astronomy workshops, and provide advanced resources for those who want to dive deeper.', 'A hub for cosmic exploration. We organize stargazing sessions, telescope workshops, and discuss the mysteries of the universe.', 2),
  ('technical', 'CAE Club', '/cae.png', 'Computer-Aided Engineering Club deals with common engineering problems and develops optimum solutions using CAE software. We conduct workshops, seminars, webinars, and CAD competitions.', 'Computer-Aided Engineering Club. We solve engineering problems using simulation software like ANSYS and Abaqus.', 3),
  ('technical', 'CFA Club', '/CFA.jpg', 'The Finance and Analytics Club aims to prepare students for corporate and research-based financial problems. We focus on financial modeling, data analysis, and investment strategies.', 'The Finance and Analytics Club. We prepare students for corporate finance, algorithmic trading, and data analysis roles.', 4),
  ('technical', 'Concrete Club', '/concreate.jpg', 'Dedicated to exploring concrete technology and civil engineering applications. The club conducts workshops on construction materials, structural design, and sustainable building practices.', 'Exploring civil engineering and sustainable construction. We conduct workshops on structural design and concrete technology.', 5),
  ('technical', 'Electronics Club', '/electronics.png', 'A motley of electronics fanatics providing a platform to explore the fascinating field of electronics. We conduct lecture series, workshops, seminars, and competitions with hands-on experience.', 'For the hardware fanatics. We explore IoT, embedded systems, and circuit design through hands-on workshops and hackathons.', 6),
  ('technical', 'Cynaptics', '/cynaptics.jpg', 'Focused on artificial intelligence, machine learning, and neural networks. The club works on cutting-edge AI projects, organizes workshops on deep learning, and participates in AI competitions.', 'The AI & ML Club. We work on neural networks, deep learning projects, and compete in Kaggle competitions.', 7),
  ('technical', 'GDSC', '/gdsc.png', 'Google Developer Student Club - A vibrant community of developers exploring web development, AI/ML, Android development, and cloud computing. We empower students through workshops and hackathons.', 'Google Developer Student Club. We focus on Web Dev, App Dev, and Cloud Computing, empowering students with Google technologies.', 8),
  ('technical', 'Gymkhana Web Team', '/Web_Team_Logo.aeedf74e.png', 'The technical backbone of Student Gymkhana, responsible for developing and maintaining the official Gymkhana website and various web applications using modern web technologies.', 'The tech backbone of the institute. We develop and maintain the official websites, portals, and apps for the Gymkhana.', 9),
  ('technical', 'IVDC', '/ivdc.jpg', 'Intelligent Vehicle Design Club focuses on automotive engineering, autonomous vehicles, and intelligent transportation systems. We design concept vehicles and participate in Formula Student competitions.', 'Intelligent Vehicle Design Club. We design autonomous and electric concept vehicles for competitions like Formula Student.', 10),
  ('technical', 'Metacryst', '/MetaCryst Logo1.a914f007.png', 'A club dedicated to materials science and crystallography. We explore the structure, properties, and applications of various materials, conduct research projects in materials engineering.', 'Materials Science Club. We explore crystallography, metallurgy, and smart materials through research and experiments.', 11),
  ('technical', 'Programming Club', '/pclub.png', 'A community of highly enthusiastic students focused on development, algorithms, security, ML, and all aspects of programming. We organize coding competitions, hackathons, and workshops.', 'The coding hub. We focus on Competitive Programming (CP), DSA, Cybersecurity, and open-source development.', 12),
  ('technical', 'Quantum Computing Club', '/quantum computing.abcb2b09.jpg', 'Exploring the revolutionary field of quantum computing. The club conducts workshops on quantum algorithms, quantum cryptography, and provides hands-on experience with quantum platforms.', 'Exploring the future of computing. We study quantum algorithms, cryptography, and Qiskit implementations.', 13),
  ('technical', 'Robotics Club', '/robotics.jpg', 'A diverse group of students who loves to build robots. We build micromouse, hexapod, line followers, humanoids, and robotic arms. If you''re thrilled by robots, this is the place to be.', 'We build machines that move. From line followers and micromouse to humanoids and industrial arms.', 14),
  ('technical', 'Biocrats Club', '/Biocrats.jpg', 'Dedicated to biological sciences, biotechnology, and biomedical engineering. We conduct workshops on bioinformatics, synthetic biology, and organize seminars on the latest advances.', 'The Biotech Club. We explore bioinformatics, genetic engineering, and synthetic biology through seminars and projects.', 15),
  ('cultural', 'Aaina Club', '/aaina_logo.png', 'A group of enthusiastic people who love to make UAVs. We deal with designing, building, and flying miniaturized aircraft. The club participates in various technical fests and competitions across the country.', 'The Dramatics Society. We perform street plays (Nukkad), stage plays, and mimes to showcase emotions and social causes.', 1),
  ('cultural', 'Avana Club', '/avana.png', 'A hub of cosmic exploration open to everyone with curiosity about the universe. We offer stargazing sessions, astronomy workshops, and provide advanced resources for those who want to dive deeper.', NULL, 2),
  ('cultural', 'Cinephiles', '/cinephiles.jpg', 'Computer-Aided Engineering Club deals with common engineering problems and develops optimum solutions using CAE software. We conduct workshops, seminars, webinars, and CAD competitions.', 'The Movie Club. A haven for cinema lovers. We organize screenings, filmmaking workshops, and movie discussions.', 3),
  ('cultural', 'Kaizen Dance Crew', '/alphad.jpg', 'The Finance and Analytics Club aims to prepare students for corporate and research-based financial problems. We focus on financial modeling, data analysis, and investment strategies.', 'The official dance club. We express ourselves through Hip-hop, Contemporary, Bollywood, and Classical dance forms.', 4),
  ('cultural', 'The Debating Society', '/Debsoc.jpg', 'Dedicated to exploring concrete technology and civil engineering applications. The club conducts workshops on construction materials, structural design, and sustainable building practices.', 'The voice of reason. We hone public speaking and argumentation skills through parliamentary debates and MUNs.', 5),
  ('cultural', 'EBSB Club', '/ebsb.png', 'A motley of electronics fanatics providing a platform to explore the fascinating field of electronics. We conduct lecture series, workshops, seminars, and competitions with hands-on experience.', 'Ek Bharat Shreshtha Bharat. We celebrate the cultural diversity of India through exchange programs and ethnic events.', 6),
  ('cultural', 'Gaming Club', '/gaming.png', 'Focused on artificial intelligence, machine learning, and neural networks. The club works on cutting-edge AI projects, organizes workshops on deep learning, and participates in AI competitions.', 'The Esports hub. We organize competitive gaming tournaments for PC and mobile games like Valorant, CS:GO, and BGMI.', 7),
  ('cultural', 'Kalakriti Club', '/kalakriti.png', 'Google Developer Student Club - A vibrant community of developers exploring web development, AI/ML, Android development, and cloud computing. We empower students through workshops and hackathons.', 'The Fine Arts Club. From sketching and painting to digital art and crafting, we color the campus with creativity.', 8),
  ('cultural', 'Literary Club', '/literary.jpg', 'The technical backbone of Student Gymkhana, responsible for developing and maintaining the official Gymkhana website and various web applications using modern web technologies.', 'For the wordsmiths. We organize poetry slams, creative writing workshops, debates, and open mic nights.', 9),
  ('cultural', 'Mystic Hues', '/Mystichues.png', 'Intelligent Vehicle Design Club focuses on automotive engineering, autonomous vehicles, and intelligent transportation systems. We design concept vehicles and participate in Formula Student competitions.', 'The Photography & Design Club. We capture moments through lenses and create visual stories through graphic design.', 10),
  ('cultural', 'Music Club', '/Music.jpg', 'A club dedicated to materials science and crystallography. We explore the structure, properties, and applications of various materials, conduct research projects in materials engineering.', 'For the melody makers. We are a group of vocalists and instrumentalists who jam, perform, and live for music.', 11),
  ('cultural', 'Prakriti', '/Prakriti.jpg', 'A community of highly enthusiastic students focused on development, algorithms, security, ML, and all aspects of programming. We organize coding competitions, hackathons, and workshops.', NULL, 12),
  ('cultural', 'The Quiz Club', '/quiz.jpg', 'Exploring the revolutionary field of quantum computing. The club conducts workshops on quantum algorithms, quantum cryptography, and provides hands-on experience with quantum platforms.', 'For the trivia buffs. We conduct quizzes on general knowledge, pop culture, sports, technology, and more.', 13),
  ('cultural', 'Srijan', '/Srijan.jpg', 'A diverse group of students who loves to build robots. We build micromouse, hexapod, line followers, humanoids, and robotic arms. If you''re thrilled by robots, this is the place to be.', NULL, 14),
  ('cultural', 'VLR Club', '/vlr.png', 'Dedicated to biological sciences, biotechnology, and biomedical engineering. We conduct workshops on bioinformatics, synthetic biology, and organize seminars on the latest advances.', NULL, 15),
  ('sports', 'Athletics Club', '/athletics.png', 'A club for sprinting, long-distance running, jumps, and track-and-field events. Focused on building endurance, agility, and competitive spirit.', 'Run, Jump, Throw. We focus on track and field events, endurance training, and physical conditioning.', 1),
  ('sports', 'Aquatics Club', '/aquatics.jpg', 'Dedicated to swimming and aquatic sports. Conducts training sessions, competitions, and promotes physical fitness and water safety.', 'Dive in! We conduct swimming training, water polo matches, and promote aquatic fitness.', 2),
  ('sports', 'Badminton Club', '/Badminton_club.png', 'A vibrant club for badminton enthusiasts. Organizes practice sessions, tournaments, and coaching modules for beginners and advanced players.', 'Smash it! A community for badminton lovers offering coaching, practice courts, and tournaments.', 3),
  ('sports', 'Basketball Club', '/basketball.png', 'A passionate community of basketball players focusing on drills, strategy, teamwork, and inter-college competitions.', 'Dribble and Shoot. We focus on team strategy, drills, and high-intensity inter-college matches.', 4),
  ('sports', 'Chess Club', '/chess.jpg', 'A hub for chess lovers that promotes strategic thinking. Conducts regular matches, championships, and competitive training sessions.', 'Checkmate. A club for strategic minds to practice tactics, openings, and compete in rapid/blitz tournaments.', 5),
  ('sports', 'Cricket Club', '/cricket.jpg', 'A cricketing community that hosts practice nets, inter-batch matches, and league competitions. Focus on skill development and teamwork.', 'The gentlemen''s game. We host net practice, inter-batch leagues, and represent the institute in tournaments.', 6),
  ('sports', 'Football Club', '/football.jpg', 'A highly energetic club for football players focusing on stamina, skill drills, tactical discipline, and inter-campus tournaments.', 'The beautiful game. We focus on stamina, tactical discipline, and teamwork on the field.', 7),
  ('sports', 'Squash Club', '/squash.png', 'A club for squash players offering training, friendly matches, and competitive events. Encourages agility and quick decision-making.', 'High-intensity court action. We offer training for agility, reflex improvement, and friendly matches.', 8),
  ('sports', 'Tennis Club', '/tennis.jpg', 'Promotes tennis through coaching, practice sessions, and tournaments. Ideal for both beginners and advanced players.', 'Ace your game. Lawn tennis coaching and matches for beginners and advanced players alike.', 9),
  ('sports', 'Table Tennis Club', '/tabletennis.png', 'A club for TT players with regular practice, coaching sessions, friendly matches, and competitive tournaments.', 'Spin and Smash. Fast-paced ping pong action with regular practice sessions and competitions.', 10),
  ('sports', 'Volleyball Club', '/vollyball.png', 'Community of volleyball enthusiasts focusing on teamwork, serves, spikes, and competitive training.', 'Bump, Set, Spike. We foster teamwork and agility through regular volleyball training.', 11),
  ('sports', 'Yoga and Fitness Club', '/gym.jpg', 'Promotes physical and mental wellness through yoga, stretching, meditation, and fitness workshops.', 'Mind and Body. We promote wellness through asanas, meditation, and flexibility workshops.', 12)
ON CONFLICT (category, name) DO NOTHING;

INSERT INTO site_club_heads (category, club_name, name, role, instagram_url, linkedin_url, sort_order) VALUES
  ('technical', 'Aeromodelling', 'B. Venkata Chakrapani', 'Head', 'https://www.instagram.com/chakri_leader?igsh=MXE5anQyZmJzZXBrMQ%3D%3D&utm_source=qr', 'https://www.linkedin.com/in/chakrapani-burra-086878352?utm_source=share_via&utm_content=profile&utm_medium=member_ios', 1),
  ('technical', 'Astronomy', 'Shrey Aggarwal', 'Head', 'https://www.instagram.com/shrey_aggarwal021?igsh=M2QwNTQxcmdmdG44', 'https://www.linkedin.com/in/shrey-aggarwal-92154732a', 2),
  ('technical', 'CFA', 'Vidushi Rajhans', 'Head', 'https://instagram.com/vidushirajhans', 'https://www.linkedin.com/in/vidushi-rajhans-334843322?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', 3),
  ('technical', 'Concreate Club', 'Yug Prabhat', 'Head', 'https://www.instagram.com/yug_0919?igsh=cm5pamxiMzEyNmFi', 'http://www.linkedin.com/in/yug-prabhat-a3a78831a', 4),
  ('technical', 'Electronics Club', 'Dhananjay Dhumal', 'President', 'https://www.instagram.com/itsdhananjaydhumal/', 'https://www.linkedin.com/in/dhananjay-dhumal-71921731a/', 5),
  ('technical', 'Cynaptics', 'Yash Bhamare', 'President', 'https://www.instagram.com/cynapticsclubiiti/', 'https://www.linkedin.com/in/yash-bhamare-887a2a330?originalSubdomain=in', 6),
  ('technical', 'GDSC', 'S Varshith Reddy', 'Head', 'https://www.instagram.com/varshith_8121?igsh=MWp1OWhraTZpZTdiZA==', 'https://www.linkedin.com/in/s-varshith-reddy', 7),
  ('technical', 'Infinitrix - The Math Club', 'Ayinala Sri Nikesh', 'President', 'https://www.instagram.com/srinikesh_31/?hl=en', 'https://www.linkedin.com/in/ayinala-sri-nikesh-752635311//', 8),
  ('technical', 'IVDC', 'Tirth Vinodrai Gohil', 'President', 'https://www.instagram.com/_tirthgohil', 'https://www.linkedin.com/in/tirth-gohil-9b4980339/', 9),
  ('technical', 'Metacryst', 'Antro Victor Santhyas P', 'Head', 'https://www.instagram.com/antrovictor?igsh=MWJmZWRhenI1M2Rvdg==', 'https://www.linkedin.com/in/antro-victor-santhyas-p-22b44335b?utm_source=share_via&utm_content=profile&utm_medium=member_android', 10),
  ('technical', 'Pclub', 'Akarsh Raj', 'President, Cybersecurity Division', 'https://www.instagram.com/akarsh_200428?igsh=OTVoM3gwNHU2ZjRt', 'https://www.linkedin.com/in/akarsh-raj-a74a4931a?utm_source=share_via&utm_content=profile&utm_medium=member_android', 11),
  ('technical', 'Pclub', 'Hrishabh Mittal', 'President, CP Division', 'https://www.instagram.com/hrishabh_mittal', 'https://www.linkedin.com/in/hrishabh-mittal', 12),
  ('technical', 'Pclub', 'Kartikey Raghav', 'President, Software Division', 'https://www.instagram.com/k_raghav_', 'https://www.linkedin.com/in/k-raghav-', 13),
  ('technical', 'Quantum Computing', 'V Hemal', 'President', 'https://www.instagram.com/hemal_2510/', 'https://www.linkedin.com/in/hemal-vinod/', 14),
  ('technical', 'Robotics', 'Ananya Shubhangi Sinha', 'President', 'https://www.instagram.com/ananyassinha?igsh=c2FyNnZwYWF6cnl1', 'https://www.linkedin.com/in/ananya-sinha-1721ba327?utm_source=share_via&utm_content=profile&utm_medium=member_android', 15),
  ('technical', 'Biocrats Club', 'Ayushi Rawat', 'Club Head', 'https://www.instagram.com/ayushirawat._', 'http://www.linkedin.com/in/ayushi-rawat-aa8002263', 16),
  ('technical', 'Gymkhana Web Team', 'Abhishek Kumar Verma', 'Head', 'https://www.instagram.com/iabhi_shekkk/', 'https://in.linkedin.com/in/abhishek-verma-900178329', 17),
  ('technical', 'Team Vyoman', 'Gaurav Singh', 'Head', 'https://www.instagram.com/gaurav_singh2299?igsh=dDIwZHVmaXUxaGFw', 'https://www.linkedin.com/in/gaurav-singh-7a476031b?utm_source=share_via&utm_content=profile&utm_medium=member_android', 18),
  ('cultural', 'AAINA', 'Mapansh Phogat', 'Head', 'https://www.instagram.com/dramaticsclubiiti/', 'https://www.linkedin.com/in/aaina-iit-indore-832082273/', 1),
  ('cultural', 'Avana', 'Mohnish Raj', 'Head', 'https://www.instagram.com/avana_iiti/', 'https://in.linkedin.com/in/mohnish-raj-77b9aa230', 2),
  ('cultural', 'Cinephiles', 'Harsh Pathak', 'Head', 'https://www.instagram.com/cinephiles_iiti/', 'https://www.linkedin.com/in/harsh-pathak-12b1a7318?utm_source=share_via&utm_content=profile&utm_medium=member_android', 3),
  ('cultural', 'Kaizen Dance Crew', 'Sai venkat', 'Head', 'https://www.instagram.com/d_alphazcrew/', 'https://www.linkedin.com/in/sai-venkata-krishna-payam-676966335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app#', 4),
  ('cultural', 'Debsoc', 'Sanskriti Jain', 'Head', 'https://www.instagram.com/debsociiti/', 'https://www.linkedin.com/in/sanskriti-jain-000588319/', 5),
  ('cultural', 'EBSB', 'Yalavarthi Udayasri', 'Head', 'https://www.instagram.com/ebsbclub_iiti/', 'https://www.linkedin.com/company/ek-bharat-shreshtha-bharat-iit-indore/', 6),
  ('cultural', 'Gaming Club', 'Rubal Dhoke', 'Head', 'https://www.instagram.com/gamingclubiiti/', 'https://www.linkedin.com/in/rubal-dhoke-978a64312/', 7),
  ('cultural', 'Kalakriti', 'Shruti Turare', 'Head', 'https://www.instagram.com/kalakriti_iiti/', 'https://www.linkedin.com/in/shruti-turare-a5184a286/', 8),
  ('cultural', 'Music Club', 'Rohan Jain', 'Head', 'https://www.instagram.com/themusicclub.iiti/', 'https://www.linkedin.com/in/rohan-jain-61804b320?utm_source=share_via&utm_content=profile&utm_medium=member_android', 9),
  ('cultural', 'Mystic Hues', 'Yash Modi', 'Head', 'https://www.instagram.com/mystichues?igsh-N2RxeWU4dmcyb3L/3', 'https://www.linkedin.com/in/yash-modi-6b8644332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', 10),
  ('cultural', 'Prakriti Club', 'Vikas', 'Head', 'https://www.instagram.com/prakriti.iiti/', 'https://www.linkedin.com/in/vikas-b76876325?utm_source=share_via&utm_content=profile&utm_medium=member_android', 11),
  ('cultural', 'Srijan Club', 'Aashish Sharma', 'Head', 'https://www.instagram.com/srijan_iit_indore/', 'https://www.linkedin.com/in/aashish-sharma-2a0b56379', 12),
  ('cultural', 'VLR', 'Hemant Santosh Yadav', 'Head', 'https://www.instagram.com/vlr_iiti/', 'https://www.linkedin.com/in/hemant-yadav-a86497327/', 13),
  ('cultural', 'Literary Club', 'Aaradhya Sharma', 'Head', 'https://www.instagram.com/thelitclub.iiti/', 'https://www.linkedin.com/in/aars10?utm_source=share_via&utm_content=profile&utm_medium=member_android#', 14),
  ('cultural', 'Quiz Club', 'Aayush Sharma', 'Head', NULL, 'https://in.linkedin.com/in/aayush-sharma-88b1b3321', 15),
  ('cultural', 'BGA Club', 'Saurabh Yadav', 'Head', NULL, NULL, 16),
  ('cultural', 'Fashion Club', 'Attuluru Rahul', 'Head', NULL, 'https://www.linkedin.com/in/rahul-attuluru-940866312', 17),
  ('cultural', 'Nirtyanjali', 'Pipalva Krisha', 'Head', NULL, 'https://www.linkedin.com/in/krisha-pipalva', 18),
  ('sports', 'Athletics Club', 'Ayush Raj', 'Head', 'https://www.instagram.com/ayushraj93jh?igsh=MXBhaTd6NDh0bzUzcQ==', NULL, 1),
  ('sports', 'Aquatics Club', 'Harshavardhan Pawar', 'Head', 'https://www.instagram.com/aquaticsclub.iiti/', NULL, 2),
  ('sports', 'Badminton Club', 'Parv Khandelwal', 'Head', 'https://www.instagram.com/parv_khandelwal2006?igsh=MjF0c3hvYmhkOHVl&utm_source=qr', NULL, 3),
  ('sports', 'Basketball Club', 'Swarit Porwal', 'Head', 'https://www.instagram.com/_swarit_7?igsh=YXg1YnphZTA2enM1', NULL, 4),
  ('sports', 'Chess Club', 'Shriram Naik', 'Head', 'https://www.instagram.com/theberserkers_iiti/', NULL, 5),
  ('sports', 'Cricket Club', 'Sanyam Babel', 'Head', 'https://www.instagram.com/cricket_iiti/', NULL, 6),
  ('sports', 'Football Club', 'Aniket Baskey', 'Head', 'https://www.instagram.com/s_h_i_l_0_h?utm_source=qr', NULL, 7),
  ('sports', 'Squash Club', 'Paholpreat Kaur', 'Head', 'https://www.instagram.com/squash_club_iiti_/', NULL, 8),
  ('sports', 'Tennis Club', 'Kavin Krishnan S', 'Head', 'https://www.instagram.com/tennis_iiti/', NULL, 9),
  ('sports', 'Table Tennis Club', 'Aarush Bindod', 'Head', 'https://www.instagram.com/not_aaaarushh?igsh=aGo1aTFxdnQ3MmFy', NULL, 10),
  ('sports', 'Volleyball Club', 'Pramod', 'Head', 'https://www.instagram.com/volleyball.iiti/?hl=en', NULL, 11),
  ('sports', 'Yoga and Fitness Club', 'Savan Gorasiya', 'Head', NULL, NULL, 12),
  ('sports', 'Cycling Club', 'Krushna Satish More', 'Head', 'https://drive.google.com/u/8/open?usp=forms_web&id=1nayfzKRzgUWURVb_BtUTlOZalbG6yOus', NULL, 13),
  ('sports', 'Hockey Club', 'SetuMadhav', 'Head', 'https://www.instagram.com/sethumadhav_19?igsh=eWZ4bG1kNGtwNTll', NULL, 14),
  ('sports', 'Weightlifting Club', 'Gaurav Tiwari', 'Head', NULL, NULL, 15)
ON CONFLICT (category, club_name, name) DO NOTHING;

INSERT INTO office_bearers (position, name, role, portfolio, photo_url, email, linkedin_url, quote, quote_by, summary, tone, sort_order) VALUES
  ('president', 'Moksha Tyagi', 'President', 'Student''s Gymkhana', '/secretaries/President.jpeg', 'president.sg@iiti.ac.in', 'https://www.linkedin.com/in/moksha-tyagi-220406330/', 'Excellence is a continuous process and not an accident.', 'Dr. A. P. J. Abdul Kalam', 'Executive head of the Students'' Gymkhana. Represents the student body in the Institute Senate and the Board of Governors.', NULL, 0),
  ('general_secretary', 'Dhruv Bhardwaj', 'General Secretary', 'Science and Technology', '/secretaries/GS SnT.jpeg', 'gs.scitech@iiti.ac.in', 'https://www.linkedin.com/in/dhruv-bhardwaj-b82b0631b/', NULL, NULL, NULL, 'bg-snt', 1),
  ('general_secretary', 'Sohil Dangi', 'General Secretary', 'Culturals', '/secretaries/GS Cult.jpg', 'gs.culturals@iiti.ac.in', 'https://www.linkedin.com/in/sohil-dangi/', NULL, NULL, NULL, 'bg-cult', 2),
  ('general_secretary', 'Badal Singh', 'General Secretary', 'Hostel Affairs', '/secretaries/GS Hostel.jpeg', 'gs.hostel@iiti.ac.in', 'https://www.linkedin.com/in/badal-singh-b659a0319/', NULL, NULL, NULL, 'bg-brand', 3),
  ('general_secretary', 'Kavyansh Raj Singh', 'General Secretary', 'Academic Affairs (UG)', '/secretaries/GS Acads UG.png', 'gs.acad.ug@iiti.ac.in', 'https://www.linkedin.com/in/kavyanshsingh/', NULL, NULL, NULL, 'bg-acad', 4),
  ('general_secretary', 'Lakshya Shukla', 'General Secretary', 'Sports Affairs', '/secretaries/GS Sports.jpg', 'gs.sports@iiti.ac.in', 'https://www.linkedin.com/in/lakshya-shukla-853542345/', NULL, NULL, NULL, 'bg-sports', 5),
  ('general_secretary', 'Vishal Shakya', 'General Secretary', 'Counselling, Outreach and Alumni', '/secretaries/GS COA.jpg', 'gs.coa@iiti.ac.in', 'https://www.linkedin.com/in/vishal-shakya-a3872628b/', NULL, NULL, NULL, 'bg-alumni', 6),
  ('general_secretary', 'Yogendra Bihare', 'General Secretary', 'Mess, Cafeteria and Allied Services', '/secretaries/GS MAC.jpg', 'gs.dining@iiti.ac.in', 'https://www.linkedin.com/in/yogendra-bihare-b91b25251/', NULL, NULL, NULL, 'bg-brand-dark', 7),
  ('general_secretary', 'Isha Sharma', 'General Secretary', 'Academic Affairs (PG)', '/secretaries/GS Acad Pg.JPEG', 'gs.acad.pg@iiti.ac.in', 'https://www.linkedin.com/in/isha-sharma-a92b7a1a2/', NULL, NULL, NULL, 'bg-acad', 8)
ON CONFLICT (position, portfolio) DO NOTHING;
