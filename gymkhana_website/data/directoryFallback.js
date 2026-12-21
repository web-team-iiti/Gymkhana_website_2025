// Fallback copy of the clubs, club heads and office bearers.
// The site reads these from the database (tables site_clubs, site_club_heads,
// office_bearers; see db/migrations/20261221_clubs_and_office_bearers.sql).
// This file is only used when those tables are missing, empty or unreachable,
// so pages never go blank. Edit the database, not this file.

export const FALLBACK_CLUBS = [
  {
    "category": "technical",
    "name": "Aeromodelling Club",
    "logo_url": "/aeroclub.jpg",
    "description": "A group of enthusiastic people who love to make UAVs. We deal with designing, building, and flying miniaturized aircraft. The club participates in various technical fests and competitions across the country.",
    "short_description": "Design, build, and fly! We deal with UAVs, drones, and miniaturized aircrafts, participating in technical fests across the country.",
    "sort_order": 1
  },
  {
    "category": "technical",
    "name": "Astronomy Club",
    "logo_url": "/astronomyclub.jpg",
    "description": "A hub of cosmic exploration open to everyone with curiosity about the universe. We offer stargazing sessions, astronomy workshops, and provide advanced resources for those who want to dive deeper.",
    "short_description": "A hub for cosmic exploration. We organize stargazing sessions, telescope workshops, and discuss the mysteries of the universe.",
    "sort_order": 2
  },
  {
    "category": "technical",
    "name": "CAE Club",
    "logo_url": "/cae.png",
    "description": "Computer-Aided Engineering Club deals with common engineering problems and develops optimum solutions using CAE software. We conduct workshops, seminars, webinars, and CAD competitions.",
    "short_description": "Computer-Aided Engineering Club. We solve engineering problems using simulation software like ANSYS and Abaqus.",
    "sort_order": 3
  },
  {
    "category": "technical",
    "name": "CFA Club",
    "logo_url": "/CFA.jpg",
    "description": "The Finance and Analytics Club aims to prepare students for corporate and research-based financial problems. We focus on financial modeling, data analysis, and investment strategies.",
    "short_description": "The Finance and Analytics Club. We prepare students for corporate finance, algorithmic trading, and data analysis roles.",
    "sort_order": 4
  },
  {
    "category": "technical",
    "name": "Concrete Club",
    "logo_url": "/concreate.jpg",
    "description": "Dedicated to exploring concrete technology and civil engineering applications. The club conducts workshops on construction materials, structural design, and sustainable building practices.",
    "short_description": "Exploring civil engineering and sustainable construction. We conduct workshops on structural design and concrete technology.",
    "sort_order": 5
  },
  {
    "category": "technical",
    "name": "Electronics Club",
    "logo_url": "/electronics.png",
    "description": "A motley of electronics fanatics providing a platform to explore the fascinating field of electronics. We conduct lecture series, workshops, seminars, and competitions with hands-on experience.",
    "short_description": "For the hardware fanatics. We explore IoT, embedded systems, and circuit design through hands-on workshops and hackathons.",
    "sort_order": 6
  },
  {
    "category": "technical",
    "name": "Cynaptics",
    "logo_url": "/cynaptics.jpg",
    "description": "Focused on artificial intelligence, machine learning, and neural networks. The club works on cutting-edge AI projects, organizes workshops on deep learning, and participates in AI competitions.",
    "short_description": "The AI & ML Club. We work on neural networks, deep learning projects, and compete in Kaggle competitions.",
    "sort_order": 7
  },
  {
    "category": "technical",
    "name": "GDSC",
    "logo_url": "/gdsc.png",
    "description": "Google Developer Student Club - A vibrant community of developers exploring web development, AI/ML, Android development, and cloud computing. We empower students through workshops and hackathons.",
    "short_description": "Google Developer Student Club. We focus on Web Dev, App Dev, and Cloud Computing, empowering students with Google technologies.",
    "sort_order": 8
  },
  {
    "category": "technical",
    "name": "Gymkhana Web Team",
    "logo_url": "/Web_Team_Logo.aeedf74e.png",
    "description": "The technical backbone of Student Gymkhana, responsible for developing and maintaining the official Gymkhana website and various web applications using modern web technologies.",
    "short_description": "The tech backbone of the institute. We develop and maintain the official websites, portals, and apps for the Gymkhana.",
    "sort_order": 9
  },
  {
    "category": "technical",
    "name": "IVDC",
    "logo_url": "/ivdc.jpg",
    "description": "Intelligent Vehicle Design Club focuses on automotive engineering, autonomous vehicles, and intelligent transportation systems. We design concept vehicles and participate in Formula Student competitions.",
    "short_description": "Intelligent Vehicle Design Club. We design autonomous and electric concept vehicles for competitions like Formula Student.",
    "sort_order": 10
  },
  {
    "category": "technical",
    "name": "Metacryst",
    "logo_url": "/MetaCryst Logo1.a914f007.png",
    "description": "A club dedicated to materials science and crystallography. We explore the structure, properties, and applications of various materials, conduct research projects in materials engineering.",
    "short_description": "Materials Science Club. We explore crystallography, metallurgy, and smart materials through research and experiments.",
    "sort_order": 11
  },
  {
    "category": "technical",
    "name": "Programming Club",
    "logo_url": "/pclub.png",
    "description": "A community of highly enthusiastic students focused on development, algorithms, security, ML, and all aspects of programming. We organize coding competitions, hackathons, and workshops.",
    "short_description": "The coding hub. We focus on Competitive Programming (CP), DSA, Cybersecurity, and open-source development.",
    "sort_order": 12
  },
  {
    "category": "technical",
    "name": "Quantum Computing Club",
    "logo_url": "/quantum computing.abcb2b09.jpg",
    "description": "Exploring the revolutionary field of quantum computing. The club conducts workshops on quantum algorithms, quantum cryptography, and provides hands-on experience with quantum platforms.",
    "short_description": "Exploring the future of computing. We study quantum algorithms, cryptography, and Qiskit implementations.",
    "sort_order": 13
  },
  {
    "category": "technical",
    "name": "Robotics Club",
    "logo_url": "/robotics.jpg",
    "description": "A diverse group of students who loves to build robots. We build micromouse, hexapod, line followers, humanoids, and robotic arms. If you're thrilled by robots, this is the place to be.",
    "short_description": "We build machines that move. From line followers and micromouse to humanoids and industrial arms.",
    "sort_order": 14
  },
  {
    "category": "technical",
    "name": "Biocrats Club",
    "logo_url": "/Biocrats.jpg",
    "description": "Dedicated to biological sciences, biotechnology, and biomedical engineering. We conduct workshops on bioinformatics, synthetic biology, and organize seminars on the latest advances.",
    "short_description": "The Biotech Club. We explore bioinformatics, genetic engineering, and synthetic biology through seminars and projects.",
    "sort_order": 15
  },
  {
    "category": "cultural",
    "name": "Aaina Club",
    "logo_url": "/aaina_logo.png",
    "description": "A group of enthusiastic people who love to make UAVs. We deal with designing, building, and flying miniaturized aircraft. The club participates in various technical fests and competitions across the country.",
    "short_description": "The Dramatics Society. We perform street plays (Nukkad), stage plays, and mimes to showcase emotions and social causes.",
    "sort_order": 1
  },
  {
    "category": "cultural",
    "name": "Avana Club",
    "logo_url": "/avana.png",
    "description": "A hub of cosmic exploration open to everyone with curiosity about the universe. We offer stargazing sessions, astronomy workshops, and provide advanced resources for those who want to dive deeper.",
    "short_description": null,
    "sort_order": 2
  },
  {
    "category": "cultural",
    "name": "Cinephiles",
    "logo_url": "/cinephiles.jpg",
    "description": "Computer-Aided Engineering Club deals with common engineering problems and develops optimum solutions using CAE software. We conduct workshops, seminars, webinars, and CAD competitions.",
    "short_description": "The Movie Club. A haven for cinema lovers. We organize screenings, filmmaking workshops, and movie discussions.",
    "sort_order": 3
  },
  {
    "category": "cultural",
    "name": "Kaizen Dance Crew",
    "logo_url": "/alphad.jpg",
    "description": "The Finance and Analytics Club aims to prepare students for corporate and research-based financial problems. We focus on financial modeling, data analysis, and investment strategies.",
    "short_description": "The official dance club. We express ourselves through Hip-hop, Contemporary, Bollywood, and Classical dance forms.",
    "sort_order": 4
  },
  {
    "category": "cultural",
    "name": "The Debating Society",
    "logo_url": "/Debsoc.jpg",
    "description": "Dedicated to exploring concrete technology and civil engineering applications. The club conducts workshops on construction materials, structural design, and sustainable building practices.",
    "short_description": "The voice of reason. We hone public speaking and argumentation skills through parliamentary debates and MUNs.",
    "sort_order": 5
  },
  {
    "category": "cultural",
    "name": "EBSB Club",
    "logo_url": "/ebsb.png",
    "description": "A motley of electronics fanatics providing a platform to explore the fascinating field of electronics. We conduct lecture series, workshops, seminars, and competitions with hands-on experience.",
    "short_description": "Ek Bharat Shreshtha Bharat. We celebrate the cultural diversity of India through exchange programs and ethnic events.",
    "sort_order": 6
  },
  {
    "category": "cultural",
    "name": "Gaming Club",
    "logo_url": "/gaming.png",
    "description": "Focused on artificial intelligence, machine learning, and neural networks. The club works on cutting-edge AI projects, organizes workshops on deep learning, and participates in AI competitions.",
    "short_description": "The Esports hub. We organize competitive gaming tournaments for PC and mobile games like Valorant, CS:GO, and BGMI.",
    "sort_order": 7
  },
  {
    "category": "cultural",
    "name": "Kalakriti Club",
    "logo_url": "/kalakriti.png",
    "description": "Google Developer Student Club - A vibrant community of developers exploring web development, AI/ML, Android development, and cloud computing. We empower students through workshops and hackathons.",
    "short_description": "The Fine Arts Club. From sketching and painting to digital art and crafting, we color the campus with creativity.",
    "sort_order": 8
  },
  {
    "category": "cultural",
    "name": "Literary Club",
    "logo_url": "/literary.jpg",
    "description": "The technical backbone of Student Gymkhana, responsible for developing and maintaining the official Gymkhana website and various web applications using modern web technologies.",
    "short_description": "For the wordsmiths. We organize poetry slams, creative writing workshops, debates, and open mic nights.",
    "sort_order": 9
  },
  {
    "category": "cultural",
    "name": "Mystic Hues",
    "logo_url": "/Mystichues.png",
    "description": "Intelligent Vehicle Design Club focuses on automotive engineering, autonomous vehicles, and intelligent transportation systems. We design concept vehicles and participate in Formula Student competitions.",
    "short_description": "The Photography & Design Club. We capture moments through lenses and create visual stories through graphic design.",
    "sort_order": 10
  },
  {
    "category": "cultural",
    "name": "Music Club",
    "logo_url": "/Music.jpg",
    "description": "A club dedicated to materials science and crystallography. We explore the structure, properties, and applications of various materials, conduct research projects in materials engineering.",
    "short_description": "For the melody makers. We are a group of vocalists and instrumentalists who jam, perform, and live for music.",
    "sort_order": 11
  },
  {
    "category": "cultural",
    "name": "Prakriti",
    "logo_url": "/Prakriti.jpg",
    "description": "A community of highly enthusiastic students focused on development, algorithms, security, ML, and all aspects of programming. We organize coding competitions, hackathons, and workshops.",
    "short_description": null,
    "sort_order": 12
  },
  {
    "category": "cultural",
    "name": "The Quiz Club",
    "logo_url": "/quiz.jpg",
    "description": "Exploring the revolutionary field of quantum computing. The club conducts workshops on quantum algorithms, quantum cryptography, and provides hands-on experience with quantum platforms.",
    "short_description": "For the trivia buffs. We conduct quizzes on general knowledge, pop culture, sports, technology, and more.",
    "sort_order": 13
  },
  {
    "category": "cultural",
    "name": "Srijan",
    "logo_url": "/Srijan.jpg",
    "description": "A diverse group of students who loves to build robots. We build micromouse, hexapod, line followers, humanoids, and robotic arms. If you're thrilled by robots, this is the place to be.",
    "short_description": null,
    "sort_order": 14
  },
  {
    "category": "cultural",
    "name": "VLR Club",
    "logo_url": "/vlr.png",
    "description": "Dedicated to biological sciences, biotechnology, and biomedical engineering. We conduct workshops on bioinformatics, synthetic biology, and organize seminars on the latest advances.",
    "short_description": null,
    "sort_order": 15
  },
  {
    "category": "sports",
    "name": "Athletics Club",
    "logo_url": "/athletics.png",
    "description": "A club for sprinting, long-distance running, jumps, and track-and-field events. Focused on building endurance, agility, and competitive spirit.",
    "short_description": "Run, Jump, Throw. We focus on track and field events, endurance training, and physical conditioning.",
    "sort_order": 1
  },
  {
    "category": "sports",
    "name": "Aquatics Club",
    "logo_url": "/aquatics.jpg",
    "description": "Dedicated to swimming and aquatic sports. Conducts training sessions, competitions, and promotes physical fitness and water safety.",
    "short_description": "Dive in! We conduct swimming training, water polo matches, and promote aquatic fitness.",
    "sort_order": 2
  },
  {
    "category": "sports",
    "name": "Badminton Club",
    "logo_url": "/Badminton_club.png",
    "description": "A vibrant club for badminton enthusiasts. Organizes practice sessions, tournaments, and coaching modules for beginners and advanced players.",
    "short_description": "Smash it! A community for badminton lovers offering coaching, practice courts, and tournaments.",
    "sort_order": 3
  },
  {
    "category": "sports",
    "name": "Basketball Club",
    "logo_url": "/basketball.png",
    "description": "A passionate community of basketball players focusing on drills, strategy, teamwork, and inter-college competitions.",
    "short_description": "Dribble and Shoot. We focus on team strategy, drills, and high-intensity inter-college matches.",
    "sort_order": 4
  },
  {
    "category": "sports",
    "name": "Chess Club",
    "logo_url": "/chess.jpg",
    "description": "A hub for chess lovers that promotes strategic thinking. Conducts regular matches, championships, and competitive training sessions.",
    "short_description": "Checkmate. A club for strategic minds to practice tactics, openings, and compete in rapid/blitz tournaments.",
    "sort_order": 5
  },
  {
    "category": "sports",
    "name": "Cricket Club",
    "logo_url": "/cricket.jpg",
    "description": "A cricketing community that hosts practice nets, inter-batch matches, and league competitions. Focus on skill development and teamwork.",
    "short_description": "The gentlemen's game. We host net practice, inter-batch leagues, and represent the institute in tournaments.",
    "sort_order": 6
  },
  {
    "category": "sports",
    "name": "Football Club",
    "logo_url": "/football.jpg",
    "description": "A highly energetic club for football players focusing on stamina, skill drills, tactical discipline, and inter-campus tournaments.",
    "short_description": "The beautiful game. We focus on stamina, tactical discipline, and teamwork on the field.",
    "sort_order": 7
  },
  {
    "category": "sports",
    "name": "Squash Club",
    "logo_url": "/squash.png",
    "description": "A club for squash players offering training, friendly matches, and competitive events. Encourages agility and quick decision-making.",
    "short_description": "High-intensity court action. We offer training for agility, reflex improvement, and friendly matches.",
    "sort_order": 8
  },
  {
    "category": "sports",
    "name": "Tennis Club",
    "logo_url": "/tennis.jpg",
    "description": "Promotes tennis through coaching, practice sessions, and tournaments. Ideal for both beginners and advanced players.",
    "short_description": "Ace your game. Lawn tennis coaching and matches for beginners and advanced players alike.",
    "sort_order": 9
  },
  {
    "category": "sports",
    "name": "Table Tennis Club",
    "logo_url": "/tabletennis.png",
    "description": "A club for TT players with regular practice, coaching sessions, friendly matches, and competitive tournaments.",
    "short_description": "Spin and Smash. Fast-paced ping pong action with regular practice sessions and competitions.",
    "sort_order": 10
  },
  {
    "category": "sports",
    "name": "Volleyball Club",
    "logo_url": "/vollyball.png",
    "description": "Community of volleyball enthusiasts focusing on teamwork, serves, spikes, and competitive training.",
    "short_description": "Bump, Set, Spike. We foster teamwork and agility through regular volleyball training.",
    "sort_order": 11
  },
  {
    "category": "sports",
    "name": "Yoga and Fitness Club",
    "logo_url": "/gym.jpg",
    "description": "Promotes physical and mental wellness through yoga, stretching, meditation, and fitness workshops.",
    "short_description": "Mind and Body. We promote wellness through asanas, meditation, and flexibility workshops.",
    "sort_order": 12
  }
];

export const FALLBACK_CLUB_HEADS = [
  {
    "category": "technical",
    "club_name": "Aeromodelling",
    "name": "B. Venkata Chakrapani",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/chakri_leader?igsh=MXE5anQyZmJzZXBrMQ%3D%3D&utm_source=qr",
    "linkedin_url": "https://www.linkedin.com/in/chakrapani-burra-086878352?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    "sort_order": 1
  },
  {
    "category": "technical",
    "club_name": "Astronomy",
    "name": "Shrey Aggarwal",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/shrey_aggarwal021?igsh=M2QwNTQxcmdmdG44",
    "linkedin_url": "https://www.linkedin.com/in/shrey-aggarwal-92154732a",
    "sort_order": 2
  },
  {
    "category": "technical",
    "club_name": "CFA",
    "name": "Vidushi Rajhans",
    "role": "Head",
    "instagram_url": "https://instagram.com/vidushirajhans",
    "linkedin_url": "https://www.linkedin.com/in/vidushi-rajhans-334843322?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    "sort_order": 3
  },
  {
    "category": "technical",
    "club_name": "Concreate Club",
    "name": "Yug Prabhat",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/yug_0919?igsh=cm5pamxiMzEyNmFi",
    "linkedin_url": "http://www.linkedin.com/in/yug-prabhat-a3a78831a",
    "sort_order": 4
  },
  {
    "category": "technical",
    "club_name": "Electronics Club",
    "name": "Dhananjay Dhumal",
    "role": "President",
    "instagram_url": "https://www.instagram.com/itsdhananjaydhumal/",
    "linkedin_url": "https://www.linkedin.com/in/dhananjay-dhumal-71921731a/",
    "sort_order": 5
  },
  {
    "category": "technical",
    "club_name": "Cynaptics",
    "name": "Yash Bhamare",
    "role": "President",
    "instagram_url": "https://www.instagram.com/cynapticsclubiiti/",
    "linkedin_url": "https://www.linkedin.com/in/yash-bhamare-887a2a330?originalSubdomain=in",
    "sort_order": 6
  },
  {
    "category": "technical",
    "club_name": "GDSC",
    "name": "S Varshith Reddy",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/varshith_8121?igsh=MWp1OWhraTZpZTdiZA==",
    "linkedin_url": "https://www.linkedin.com/in/s-varshith-reddy",
    "sort_order": 7
  },
  {
    "category": "technical",
    "club_name": "Infinitrix - The Math Club",
    "name": "Ayinala Sri Nikesh",
    "role": "President",
    "instagram_url": "https://www.instagram.com/srinikesh_31/?hl=en",
    "linkedin_url": "https://www.linkedin.com/in/ayinala-sri-nikesh-752635311//",
    "sort_order": 8
  },
  {
    "category": "technical",
    "club_name": "IVDC",
    "name": "Tirth Vinodrai Gohil",
    "role": "President",
    "instagram_url": "https://www.instagram.com/_tirthgohil",
    "linkedin_url": "https://www.linkedin.com/in/tirth-gohil-9b4980339/",
    "sort_order": 9
  },
  {
    "category": "technical",
    "club_name": "Metacryst",
    "name": "Antro Victor Santhyas P",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/antrovictor?igsh=MWJmZWRhenI1M2Rvdg==",
    "linkedin_url": "https://www.linkedin.com/in/antro-victor-santhyas-p-22b44335b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 10
  },
  {
    "category": "technical",
    "club_name": "Pclub",
    "name": "Akarsh Raj",
    "role": "President, Cybersecurity Division",
    "instagram_url": "https://www.instagram.com/akarsh_200428?igsh=OTVoM3gwNHU2ZjRt",
    "linkedin_url": "https://www.linkedin.com/in/akarsh-raj-a74a4931a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 11
  },
  {
    "category": "technical",
    "club_name": "Pclub",
    "name": "Hrishabh Mittal",
    "role": "President, CP Division",
    "instagram_url": "https://www.instagram.com/hrishabh_mittal",
    "linkedin_url": "https://www.linkedin.com/in/hrishabh-mittal",
    "sort_order": 12
  },
  {
    "category": "technical",
    "club_name": "Pclub",
    "name": "Kartikey Raghav",
    "role": "President, Software Division",
    "instagram_url": "https://www.instagram.com/k_raghav_",
    "linkedin_url": "https://www.linkedin.com/in/k-raghav-",
    "sort_order": 13
  },
  {
    "category": "technical",
    "club_name": "Quantum Computing",
    "name": "V Hemal",
    "role": "President",
    "instagram_url": "https://www.instagram.com/hemal_2510/",
    "linkedin_url": "https://www.linkedin.com/in/hemal-vinod/",
    "sort_order": 14
  },
  {
    "category": "technical",
    "club_name": "Robotics",
    "name": "Ananya Shubhangi Sinha",
    "role": "President",
    "instagram_url": "https://www.instagram.com/ananyassinha?igsh=c2FyNnZwYWF6cnl1",
    "linkedin_url": "https://www.linkedin.com/in/ananya-sinha-1721ba327?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 15
  },
  {
    "category": "technical",
    "club_name": "Biocrats Club",
    "name": "Ayushi Rawat",
    "role": "Club Head",
    "instagram_url": "https://www.instagram.com/ayushirawat._",
    "linkedin_url": "http://www.linkedin.com/in/ayushi-rawat-aa8002263",
    "sort_order": 16
  },
  {
    "category": "technical",
    "club_name": "Gymkhana Web Team",
    "name": "Abhishek Kumar Verma",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/iabhi_shekkk/",
    "linkedin_url": "https://in.linkedin.com/in/abhishek-verma-900178329",
    "sort_order": 17
  },
  {
    "category": "technical",
    "club_name": "Team Vyoman",
    "name": "Gaurav Singh",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/gaurav_singh2299?igsh=dDIwZHVmaXUxaGFw",
    "linkedin_url": "https://www.linkedin.com/in/gaurav-singh-7a476031b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 18
  },
  {
    "category": "cultural",
    "club_name": "AAINA",
    "name": "Mapansh Phogat",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/dramaticsclubiiti/",
    "linkedin_url": "https://www.linkedin.com/in/aaina-iit-indore-832082273/",
    "sort_order": 1
  },
  {
    "category": "cultural",
    "club_name": "Avana",
    "name": "Mohnish Raj",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/avana_iiti/",
    "linkedin_url": "https://in.linkedin.com/in/mohnish-raj-77b9aa230",
    "sort_order": 2
  },
  {
    "category": "cultural",
    "club_name": "Cinephiles",
    "name": "Harsh Pathak",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/cinephiles_iiti/",
    "linkedin_url": "https://www.linkedin.com/in/harsh-pathak-12b1a7318?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 3
  },
  {
    "category": "cultural",
    "club_name": "Kaizen Dance Crew",
    "name": "Sai venkat",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/d_alphazcrew/",
    "linkedin_url": "https://www.linkedin.com/in/sai-venkata-krishna-payam-676966335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app#",
    "sort_order": 4
  },
  {
    "category": "cultural",
    "club_name": "Debsoc",
    "name": "Sanskriti Jain",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/debsociiti/",
    "linkedin_url": "https://www.linkedin.com/in/sanskriti-jain-000588319/",
    "sort_order": 5
  },
  {
    "category": "cultural",
    "club_name": "EBSB",
    "name": "Yalavarthi Udayasri",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/ebsbclub_iiti/",
    "linkedin_url": "https://www.linkedin.com/company/ek-bharat-shreshtha-bharat-iit-indore/",
    "sort_order": 6
  },
  {
    "category": "cultural",
    "club_name": "Gaming Club",
    "name": "Rubal Dhoke",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/gamingclubiiti/",
    "linkedin_url": "https://www.linkedin.com/in/rubal-dhoke-978a64312/",
    "sort_order": 7
  },
  {
    "category": "cultural",
    "club_name": "Kalakriti",
    "name": "Shruti Turare",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/kalakriti_iiti/",
    "linkedin_url": "https://www.linkedin.com/in/shruti-turare-a5184a286/",
    "sort_order": 8
  },
  {
    "category": "cultural",
    "club_name": "Music Club",
    "name": "Rohan Jain",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/themusicclub.iiti/",
    "linkedin_url": "https://www.linkedin.com/in/rohan-jain-61804b320?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 9
  },
  {
    "category": "cultural",
    "club_name": "Mystic Hues",
    "name": "Yash Modi",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/mystichues?igsh-N2RxeWU4dmcyb3L/3",
    "linkedin_url": "https://www.linkedin.com/in/yash-modi-6b8644332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    "sort_order": 10
  },
  {
    "category": "cultural",
    "club_name": "Prakriti Club",
    "name": "Vikas",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/prakriti.iiti/",
    "linkedin_url": "https://www.linkedin.com/in/vikas-b76876325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "sort_order": 11
  },
  {
    "category": "cultural",
    "club_name": "Srijan Club",
    "name": "Aashish Sharma",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/srijan_iit_indore/",
    "linkedin_url": "https://www.linkedin.com/in/aashish-sharma-2a0b56379",
    "sort_order": 12
  },
  {
    "category": "cultural",
    "club_name": "VLR",
    "name": "Hemant Santosh Yadav",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/vlr_iiti/",
    "linkedin_url": "https://www.linkedin.com/in/hemant-yadav-a86497327/",
    "sort_order": 13
  },
  {
    "category": "cultural",
    "club_name": "Literary Club",
    "name": "Aaradhya Sharma",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/thelitclub.iiti/",
    "linkedin_url": "https://www.linkedin.com/in/aars10?utm_source=share_via&utm_content=profile&utm_medium=member_android#",
    "sort_order": 14
  },
  {
    "category": "cultural",
    "club_name": "Quiz Club",
    "name": "Aayush Sharma",
    "role": "Head",
    "instagram_url": null,
    "linkedin_url": "https://in.linkedin.com/in/aayush-sharma-88b1b3321",
    "sort_order": 15
  },
  {
    "category": "cultural",
    "club_name": "BGA Club",
    "name": "Saurabh Yadav",
    "role": "Head",
    "instagram_url": null,
    "linkedin_url": null,
    "sort_order": 16
  },
  {
    "category": "cultural",
    "club_name": "Fashion Club",
    "name": "Attuluru Rahul",
    "role": "Head",
    "instagram_url": null,
    "linkedin_url": "https://www.linkedin.com/in/rahul-attuluru-940866312",
    "sort_order": 17
  },
  {
    "category": "cultural",
    "club_name": "Nirtyanjali",
    "name": "Pipalva Krisha",
    "role": "Head",
    "instagram_url": null,
    "linkedin_url": "https://www.linkedin.com/in/krisha-pipalva",
    "sort_order": 18
  },
  {
    "category": "sports",
    "club_name": "Athletics Club",
    "name": "Ayush Raj",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/ayushraj93jh?igsh=MXBhaTd6NDh0bzUzcQ==",
    "linkedin_url": null,
    "sort_order": 1
  },
  {
    "category": "sports",
    "club_name": "Aquatics Club",
    "name": "Harshavardhan Pawar",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/aquaticsclub.iiti/",
    "linkedin_url": null,
    "sort_order": 2
  },
  {
    "category": "sports",
    "club_name": "Badminton Club",
    "name": "Parv Khandelwal",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/parv_khandelwal2006?igsh=MjF0c3hvYmhkOHVl&utm_source=qr",
    "linkedin_url": null,
    "sort_order": 3
  },
  {
    "category": "sports",
    "club_name": "Basketball Club",
    "name": "Swarit Porwal",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/_swarit_7?igsh=YXg1YnphZTA2enM1",
    "linkedin_url": null,
    "sort_order": 4
  },
  {
    "category": "sports",
    "club_name": "Chess Club",
    "name": "Shriram Naik",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/theberserkers_iiti/",
    "linkedin_url": null,
    "sort_order": 5
  },
  {
    "category": "sports",
    "club_name": "Cricket Club",
    "name": "Sanyam Babel",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/cricket_iiti/",
    "linkedin_url": null,
    "sort_order": 6
  },
  {
    "category": "sports",
    "club_name": "Football Club",
    "name": "Aniket Baskey",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/s_h_i_l_0_h?utm_source=qr",
    "linkedin_url": null,
    "sort_order": 7
  },
  {
    "category": "sports",
    "club_name": "Squash Club",
    "name": "Paholpreat Kaur",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/squash_club_iiti_/",
    "linkedin_url": null,
    "sort_order": 8
  },
  {
    "category": "sports",
    "club_name": "Tennis Club",
    "name": "Kavin Krishnan S",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/tennis_iiti/",
    "linkedin_url": null,
    "sort_order": 9
  },
  {
    "category": "sports",
    "club_name": "Table Tennis Club",
    "name": "Aarush Bindod",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/not_aaaarushh?igsh=aGo1aTFxdnQ3MmFy",
    "linkedin_url": null,
    "sort_order": 10
  },
  {
    "category": "sports",
    "club_name": "Volleyball Club",
    "name": "Pramod",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/volleyball.iiti/?hl=en",
    "linkedin_url": null,
    "sort_order": 11
  },
  {
    "category": "sports",
    "club_name": "Yoga and Fitness Club",
    "name": "Savan Gorasiya",
    "role": "Head",
    "instagram_url": null,
    "linkedin_url": null,
    "sort_order": 12
  },
  {
    "category": "sports",
    "club_name": "Cycling Club",
    "name": "Krushna Satish More",
    "role": "Head",
    "instagram_url": "https://drive.google.com/u/8/open?usp=forms_web&id=1nayfzKRzgUWURVb_BtUTlOZalbG6yOus",
    "linkedin_url": null,
    "sort_order": 13
  },
  {
    "category": "sports",
    "club_name": "Hockey Club",
    "name": "SetuMadhav",
    "role": "Head",
    "instagram_url": "https://www.instagram.com/sethumadhav_19?igsh=eWZ4bG1kNGtwNTll",
    "linkedin_url": null,
    "sort_order": 14
  },
  {
    "category": "sports",
    "club_name": "Weightlifting Club",
    "name": "Gaurav Tiwari",
    "role": "Head",
    "instagram_url": null,
    "linkedin_url": null,
    "sort_order": 15
  }
];

export const FALLBACK_OFFICE_BEARERS = [
  {
    "position": "president",
    "name": "Moksha Tyagi",
    "role": "President",
    "portfolio": "Student's Gymkhana",
    "photo_url": "/secretaries/President.jpeg",
    "email": "president.sg@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/moksha-tyagi-220406330/",
    "quote": "Excellence is a continuous process and not an accident.",
    "quote_by": "Dr. A. P. J. Abdul Kalam",
    "summary": "Executive head of the Students' Gymkhana. Represents the student body in the Institute Senate and the Board of Governors.",
    "tone": null,
    "sort_order": 0
  },
  {
    "position": "general_secretary",
    "name": "Dhruv Bhardwaj",
    "role": "General Secretary",
    "portfolio": "Science and Technology",
    "photo_url": "/secretaries/GS SnT.jpeg",
    "email": "gs.scitech@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/dhruv-bhardwaj-b82b0631b/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-snt",
    "sort_order": 1
  },
  {
    "position": "general_secretary",
    "name": "Sohil Dangi",
    "role": "General Secretary",
    "portfolio": "Culturals",
    "photo_url": "/secretaries/GS Cult.jpg",
    "email": "gs.culturals@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/sohil-dangi/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-cult",
    "sort_order": 2
  },
  {
    "position": "general_secretary",
    "name": "Badal Singh",
    "role": "General Secretary",
    "portfolio": "Hostel Affairs",
    "photo_url": "/secretaries/GS Hostel.jpeg",
    "email": "gs.hostel@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/badal-singh-b659a0319/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-brand",
    "sort_order": 3
  },
  {
    "position": "general_secretary",
    "name": "Kavyansh Raj Singh",
    "role": "General Secretary",
    "portfolio": "Academic Affairs (UG)",
    "photo_url": "/secretaries/GS Acads UG.png",
    "email": "gs.acad.ug@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/kavyanshsingh/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-acad",
    "sort_order": 4
  },
  {
    "position": "general_secretary",
    "name": "Lakshya Shukla",
    "role": "General Secretary",
    "portfolio": "Sports Affairs",
    "photo_url": "/secretaries/GS Sports.jpg",
    "email": "gs.sports@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/lakshya-shukla-853542345/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-sports",
    "sort_order": 5
  },
  {
    "position": "general_secretary",
    "name": "Vishal Shakya",
    "role": "General Secretary",
    "portfolio": "Counselling, Outreach and Alumni",
    "photo_url": "/secretaries/GS COA.jpg",
    "email": "gs.coa@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/vishal-shakya-a3872628b/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-alumni",
    "sort_order": 6
  },
  {
    "position": "general_secretary",
    "name": "Yogendra Bihare",
    "role": "General Secretary",
    "portfolio": "Mess, Cafeteria and Allied Services",
    "photo_url": "/secretaries/GS MAC.jpg",
    "email": "gs.dining@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/yogendra-bihare-b91b25251/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-brand-dark",
    "sort_order": 7
  },
  {
    "position": "general_secretary",
    "name": "Isha Sharma",
    "role": "General Secretary",
    "portfolio": "Academic Affairs (PG)",
    "photo_url": "/secretaries/GS Acad Pg.JPEG",
    "email": "gs.acad.pg@iiti.ac.in",
    "linkedin_url": "https://www.linkedin.com/in/isha-sharma-a92b7a1a2/",
    "quote": null,
    "quote_by": null,
    "summary": null,
    "tone": "bg-acad",
    "sort_order": 8
  }
];
