/* Reviewed 2026-12-30. Empty optional fields are deliberately not published.
 * Photos: add only local, authorized files; see PHASE2.md for the image shape.
 * No live demo is advertised without a verified public deployment. */
const BeyondBugShowcase = {
  projects: {
  "swarm-portal": {
    "name": "SWARM Portal",
    "problem": "Event teams need one place to register and follow their application.",
    "summary": "Two-stage team registration, team codes, UPI receipt review and status tracking.",
    "technologies": [],
    "repository": "",
    "website": "https://register.beyondbug.xyz",
    "demo": "",
    "verification": "Owner-provided portal overview; source repository and live response pending.",
    "image": "Understory/understory-foliage.webp",
    "sources": []
  },
  "concord": {
    "name": "Concord",
    "problem": "Security findings arrive through disconnected DevSecOps tools.",
    "summary": "MCP-connected domain agents, triage, human approvals and an audit trail.",
    "technologies": [
      "Python",
      "FastAPI",
      "Docker",
      "SQLite"
    ],
    "repository": "https://github.com/BeyondBug/Concord",
    "demo": "",
    "image": "Understory/jaguar.webp",
    "sources": [
      "https://github.com/BeyondBug/Concord/blob/main/README.md"
    ]
  },
  "terrasecure": {
    "name": "TerraSecure",
    "problem": "Cloud misconfigurations should be caught before infrastructure is deployed.",
    "summary": "A Terraform/HCL scanner with an XGBoost model and GitHub Actions integration.",
    "technologies": [
      "Python",
      "XGBoost",
      "GitHub Actions"
    ],
    "repository": "https://github.com/BeyondBug/TerraSecure",
    "demo": "",
    "image": "Understory/tree-frog.webp",
    "attribution": "Organization fork of JashwanthMU/TerraSecure.",
    "sources": [
      "https://github.com/BeyondBug/TerraSecure/blob/main/README.md"
    ]
  },
  "crispr": {
    "name": "CRISPR",
    "problem": "A technical risk score does not explain financial exposure.",
    "summary": "SIH 2026 prototype, problem statement 26105: security findings translated into financial risk in rupees.",
    "technologies": [
      "Python",
      "FastAPI",
      "React",
      "TypeScript"
    ],
    "repository": "https://github.com/BeyondBug/CRISPR",
    "demo": "",
    "image": "Understory/orchid.webp",
    "attribution": "Organization fork of JashwanthMU/CRISPR.",
    "sources": [
      "https://github.com/BeyondBug/CRISPR/blob/main/README.md"
    ]
  },
  "vigilentops": {
    "name": "VigilentOps",
    "problem": "Scanning, CVE enrichment and remediation reviews need a shared workflow.",
    "summary": "A self-hosted security lab with findings, CVE enrichment and human-reviewed fix proposals.",
    "technologies": [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL"
    ],
    "repository": "https://github.com/BeyondBug/VigilentOps",
    "demo": "",
    "image": "Understory/big-boa.webp",
    "sources": [
      "https://github.com/BeyondBug/VigilentOps/blob/main/README.md"
    ]
  },
  "dogfood": {
    "name": "DogFood",
    "problem": "A hackathon needs consistent registration, judging and publication rules.",
    "summary": "A self-hosted portal for teams, submissions, weighted judging, voting and results.",
    "technologies": [
      "Python",
      "FastAPI",
      "SQLite",
      "Docker"
    ],
    "repository": "https://github.com/BeyondBug/DogFood",
    "demo": "",
    "image": "Floor/mushrooms.webp",
    "sources": [
      "https://github.com/BeyondBug/DogFood/blob/main/README.md",
      "https://dev.to/joker53/beyondbug-the-score-that-moved-the-boundary-that-held-3kk"
    ]
  },
  "fort-sim": {
    "name": "FORT-SIM",
    "problem": "Firewall practice should not require access to a physical appliance.",
    "summary": "FortiGate-style and Palo Alto-style learning consoles with 48 simulated tasks.",
    "technologies": [
      "React",
      "TypeScript",
      "Three.js"
    ],
    "repository": "https://github.com/BeyondBug/FORT-SIM",
    "demo": "",
    "image": "Floor/beetle.webp",
    "attribution": "Organization fork of KADHIRAVANEG/FLAMES. Simulates configuration; does not configure real appliances.",
    "sources": [
      "https://github.com/BeyondBug/FORT-SIM/blob/main/README.md"
    ]
  },
  "crms": {
    "name": "CRMS",
    "problem": "Students need access to their own published college results.",
    "summary": "Student login and published-result lookup, developed around a DevSecOps pipeline.",
    "technologies": [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL"
    ],
    "repository": "https://github.com/BeyondBug/crms",
    "demo": "",
    "image": "Canopy/scene/wide-top.webp",
    "attribution": "Organization fork of crms-devops/crms; collaborative project.",
    "sources": [
      "https://github.com/BeyondBug/crms/blob/main/README.md",
      "https://github.com/BeyondBug/crms/blob/main/backend/app/api/results.py"
    ]
  }
},
  reviewedAt: "2026-12-30",
  events: [
  {
    "id": "zero-to-hero",
    "title": "AWS Zero To Hero",
    "dateLabel": "December 2026",
    "date": "2026-12",
    "status": "conducted",
    "organizer": "AWS Student Builder Group at SIET",
    "summary": "We took students from their first cloud question to a live demo.",
    "topics": [
      "AWS fundamentals and certification pathways",
      "Live demonstration of a simple AWS project",
      "Student Builder initiatives, AWS Skill Builder and free labs",
      "Interactive AWS quiz and trivia"
    ],
    "participantCount": null,
    "images": [],
    "proofUrl": "",
    "verification": "Event information supplied by BeyondBug."
  },
  {
    "id": "swarm-2027",
    "title": "SWARM Hackathon 2027",
    "dateLabel": "7–8 January 2027",
    "tagline": "Build Bold. Ship Fast. Join the SWARM.",
    "date": "2027-01",
    "timeZone": "Asia/Kolkata",
    "registrationClosesAt": "2027-01-07T00:00:00+05:30",
    "startsAt": "2027-01-07T00:00:00+05:30",
    "endsAt": "2027-01-09T00:00:00+05:30",
    "timingPrecision": "date",
    "venue": "Tech Park, SIET · Coimbatore",
    "mode": "Fully offline",
    "host": "Sri Shakthi Institute of Engineering and Technology",
    "association": "Cloud Computing and Cyber Security Research Laboratory",
    "teamSize": "Teams of 1–4",
    "eligibility": "UG and PG students from all colleges",
    "domains": [
      "Cloud Security",
      "AI in Cybersecurity",
      "Threat Intelligence and Detection",
      "Application and API Security",
      "Vulnerability Assessment",
      "Digital Forensics and Incident Response",
      "Network Security and DevSecOps"
    ],
    "perks": "₹20+ lakh worth of vouchers and perks",
    "sponsors": [
      "TryHackMe",
      ".xyz",
      "ElevenLabs",
      "ThunderCipher",
      "SkillBit",
      "n8n"
    ],
    "technicalPartners": [
      "Hackers Infotech",
      "Skylena Info Technology"
    ],
    "tshirtPartner": "MG",
    "registrationUrl": "https://register.beyondbug.xyz",
    "portalSummary": "Built by BeyondBug: two-stage team registration, team codes, UPI receipt review and live status tracking.",
    "proofUrl": "https://register.beyondbug.xyz",
    "recap": null,
    "images": [],
    "verification": "Event details supplied by BeyondBug; public announcements corroborate dates, venue and sponsor names."
  }
],
  contributions: [
  {
    "title": "Lead",
    "description": "We help run a student cloud community, with one Group Leader and three Core Team members."
  },
  {
    "title": "Organise",
    "description": "From a hands-on AWS session to an inter-college cybersecurity hackathon."
  },
  {
    "title": "Build",
    "description": "Security labs, DevSecOps tools, learning platforms and event portals."
  },
  {
    "title": "Share",
    "description": "Public code, written build notes and beginner-friendly sessions."
  }
],
  members: {
  "harish": {
    "highlights": [
      {
        "label": "AWS SBG · Core Team"
      },
      {
        "label": "Cybersecurity, networking and CTFs"
      }
    ],
    "achievements": ["breachpoint-2026", "secleaf-2026", "lun4r-2026"]
  },
  "jashwanth": {
    "highlights": [
      {
        "label": "AWS SBG · Group Leader"
      },
      {
        "label": "TerraSecure",
        "url": "https://github.com/JashwanthMU/TerraSecure"
      },
      {
        "label": "CRISPR",
        "url": "https://github.com/JashwanthMU/CRISPR"
      },
      {
        "label": "Cloud security, DevSecOps and ML"
      }
    ],
    "achievements": ["secleaf-2026", "lun4r-2026"]
  },
  "karan": {
    "highlights": [
      {
        "label": "AWS SBG · Core Team"
      },
      {
        "label": "Security, CTFs and development"
      }
    ],
    "achievements": ["breachpoint-2026", "secleaf-2026", "lun4r-2026"]
  },
  "kadhir": {
    "highlights": [
      {
        "label": "AWS SBG · Core Team"
      },
      {
        "label": "DogFood build story on DEV",
        "url": "https://dev.to/joker53/beyondbug-the-score-that-moved-the-boundary-that-held-3kk"
      },
      {
        "label": "Linux, container security and cloud"
      }
    ],
    "achievements": ["secleaf-2026", "lun4r-2026"]
  }
},
  timeline: [
  {
    "id": "built-dogfood",
    "date": "2026",
    "dateLabel": "2026",
    "label": "Built",
    "title": "DogFood · DOGFOOD 2026",
    "description": "A self-hosted hackathon portal built in 72 hours.",
    "proofUrl": "https://dev.to/joker53/beyondbug-the-score-that-moved-the-boundary-that-held-3kk"
  },
  {
    "id": "built-crispr",
    "date": "2026",
    "dateLabel": "2026",
    "label": "Built",
    "title": "CRISPR · Smart India Hackathon 2026",
    "description": "Prototype for problem statement 26105, translating security findings into financial risk.",
    "proofUrl": "https://github.com/BeyondBug/CRISPR/blob/main/README.md"
  },
  {
    "id": "organised-zero",
    "eventId": "zero-to-hero",
    "date": "2026-12",
    "dateLabel": "December 2026",
    "label": "Organised",
    "title": "AWS Zero To Hero",
    "description": "AWS fundamentals, a live project demonstration and beginner learning resources.",
    "proofUrl": ""
  },
  {
    "id": "organising-swarm",
    "eventId": "swarm-2027",
    "date": "2027-01",
    "dateLabel": "January 2027",
    "label": "Organised",
    "title": "SWARM Hackathon 2027",
    "description": "Inter-college cybersecurity hackathon at Tech Park, SIET.",
    "proofUrl": "https://register.beyondbug.xyz"
  }
],
  memberResults: {
  "breachpoint-2026": {
    "label": "Won",
    "date": "2026",
    "title": "Breach Point ’26 · 1st",
    "description": "Attack & Defense final at AXIOS, PSG Tech.",
    "members": [
      "Harish Kumar VS",
      "Karan RJ",
      "Hariramakrishnan J",
      "Gunal S"
    ],
    "verification": "team-reported",
    "proofUrl": "https://in.linkedin.com/in/rj-karan"
  },
  "secleaf-2026": {
    "label": "Won",
    "date": "2026",
    "title": "SecLeaf Q4 · 1st",
    "description": "BeyondBug team result.",
    "members": [
      "Harish Kumar VS",
      "Jashwanth Mahalingam",
      "Karan RJ",
      "Kadhiravan E G"
    ],
    "verification": "team-reported",
    "proofUrl": "https://in.linkedin.com/in/kadhiravan-e-g"
  },
  "lun4r-2026": {
    "label": "Finalist",
    "date": "2026",
    "title": "LUN4R · 26th in qualifiers",
    "description": "Qualified for the offline final.",
    "members": [
      "Harish Kumar VS",
      "Jashwanth Mahalingam",
      "Karan RJ",
      "Kadhiravan E G"
    ],
    "verification": "scoreboard-and-team-report",
    "proofUrl": "https://ctftime.org/event/3435",
    "announcementUrl": "https://in.linkedin.com/in/harish-kumar-vs"
  }
},
  groups: {
    ctf: { title: 'CTF Competitions', label: 'Choose a competition' },
    oss: { title: 'Open Source', label: 'Choose a contribution' },
    sbg: { title: 'AWS Student Builders', label: 'Choose a community milestone' }
  },
  achievements: [
    {
      id: 'lun4r-qualifiers-2026', category: 'ctf', resultStatus: 'qualified', resultVerified: true, points: 2799, totalTeams: 325, title: 'A place in the finals',
      eventName: 'LUN4R CTF 2026 · Qualifiers', organizer: 'ROOT RIET',
      date: '', location: '', description: 'BeyondBug earned 2,799 points and qualified among the top 30 teams. The public team announcement names all four founders.',
      ranking: '26th', prize: null, recognition: 'Qualified for the finals',
      members: ['Harish Kumar VS', 'Jashwanth Mahalingam', 'Karan RJ', 'Kadhiravan E G'],
      technologies: ['Web security', 'Cryptography', 'Reverse engineering', 'Forensics', 'OSINT'],
      images: [], linkedinUrl: '', officialUrl: 'https://ctftime.org/event/3435',
      verification: 'Scoreboard verified',
      sources: [{label: 'CTFtime scoreboard', url: 'https://ctftime.org/event/3435'}, {label: 'Team announcement on Harish’s public profile', url: 'https://in.linkedin.com/in/harish-kumar-vs'}]
    },
    {
      id: 'lun4r-finals-2026', category: 'ctf', resultStatus: 'finalist', resultVerified: true, points: 1150, totalTeams: 14, mode: 'On-site', competitionUrl: 'https://ctf.rootriet.in/', title: 'LUN4R · the final round',
      eventName: 'LUN4R CTF Final', organizer: 'ROOT RIET', date: '3–4 October 2026',
      location: 'On-site · Thiruvananthapuram, India',
      description: 'BeyondBug finished the final round with 1,150 points. The CTFtime event record lists 14 teams in the final scoreboard.',
      ranking: '11th of 14 teams', prize: null, recognition: 'Finals participation', members: [],
      technologies: [], images: [], linkedinUrl: '', officialUrl: 'https://ctftime.org/event/3465',
      verification: 'Scoreboard verified', sources: [{label: 'CTFtime event and scoreboard', url: 'https://ctftime.org/event/3465'}]
    },
    {
      id: 'secleaf-q4-2026', category: 'ctf', resultStatus: 'reported', resultVerified: false, points: 7507, title: 'SecLeaf · a team-reported win',
      eventName: 'SecLeaf Q4 CTF', organizer: 'SecLeaf', date: '', location: '',
      description: 'BeyondBug’s public announcement reports first place with 7,507 points and names the four founders. An independent result board has not been verified.',
      ranking: '1st · team-reported', prize: null, recognition: 'Team-reported first place',
      members: ['Harish Kumar VS', 'Jashwanth Mahalingam', 'Karan RJ', 'Kadhiravan E G'],
      technologies: ['Forensics', 'Reverse engineering', 'Cryptography', 'OSINT', 'Web exploitation'],
      images: [], linkedinUrl: '', officialUrl: '', verification: 'Team-reported result',
      sources: [{label: 'BeyondBug announcement on Kadhiravan’s public profile', url: 'https://in.linkedin.com/in/kadhiravan-e-g'}]
    },
    {
      id: 'open-source-contributions', category: 'oss', title: 'Built in the open',
      eventName: 'BeyondBug public projects', organizer: '', date: '', location: '',
      description: 'Concord and VigilentOps are public security projects. TerraSecure is an organization fork of Jashwanth’s project. These are contributions, rather than competition awards.',
      ranking: '', prize: null, recognition: 'Open-source development', members: [],
      technologies: ['Python', 'FastAPI', 'React', 'XGBoost'], images: [], linkedinUrl: '', officialUrl: '',
      verification: 'Public repositories',
      sources: [{label: 'Concord',url:'https://github.com/BeyondBug/Concord'}, {label:'VigilentOps',url:'https://github.com/BeyondBug/VigilentOps'}, {label:'TerraSecure · organization fork',url:'https://github.com/BeyondBug/TerraSecure'}]
    },
    {
      id: 'aws-sbg-siet', category: 'sbg', title: 'A community for the next curious mind',
      eventName: 'AWS Student Builder Group at SIET', organizer: 'AWS Student Builder Group at SIET',
      date: '', location: 'Sri Shakthi Institute of Engineering and Technology · Coimbatore',
      description: 'The SIET group’s launch announcement describes hands-on cloud and AI learning, practical projects and knowledge sharing. A public institutional announcement names the four founders as the student core team.',
      ranking: '', prize: null, recognition: 'Student community involvement',
      members: ['Harish Kumar VS', 'Jashwanth Mahalingam', 'Karan RJ', 'Kadhiravan E G'],
      technologies: ['Cloud computing', 'AWS', 'AI', 'Community learning'], images: [],
      linkedinUrl: 'https://www.linkedin.com/posts/awsatsiet_aws-awsstudentbuildergroup-awsbuildercenter-activity-7511306460891353088-EmFe',
      officialUrl: '', verification: 'Public community announcement',
      sources: [{label:'Institutional announcement on Harish’s public profile',url:'https://in.linkedin.com/in/harish-kumar-vs'}]
    }
  ]
};


/** Blank and owner-unfilled values must never become public copy. */
BeyondBugShowcase.isFilled = value => typeof value === 'string' && value.trim().length > 0 && !/\[ADD(?:\b|[\s:])/i.test(value);
BeyondBugShowcase.eventState = (event, now = Date.now()) => {
  if (event.status === 'conducted') return {key: 'conducted', label: 'Conducted', register: false, countdown: false};
  const instant = typeof now === 'number' ? now : new Date(now).getTime();
  const close = Date.parse(event.registrationClosesAt), start = Date.parse(event.startsAt), end = Date.parse(event.endsAt);
  if (![instant, close, start, end].every(Number.isFinite) || close > start || start >= end)
    return {key: 'scheduled', label: 'Upcoming', register: false, countdown: false};
  if (instant >= end) return {key: 'conducted', label: 'Conducted', register: false, countdown: false};
  if (instant >= start) return {key: 'live', label: 'Happening now', register: false, countdown: false};
  if (instant >= close) return {key: 'closed', label: 'Registration closed', register: false, countdown: false};
  return {key: 'open', label: 'Registration open', register: true, countdown: true, remaining: close - instant};
};
if (typeof window !== 'undefined') window.BeyondBugShowcase = BeyondBugShowcase;
if (typeof module !== 'undefined' && module.exports) module.exports = BeyondBugShowcase;
