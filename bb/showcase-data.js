/* Reviewed 2026-12-08. Empty optional fields are deliberately not published.
 * Photos: add only local, authorized files; see PHASE2.md for the image shape.
 * No live demo is advertised without a verified public deployment. */
window.BeyondBugShowcase = {
  projects: {
    concord: {
      name: 'Concord',
      summary: 'Security findings, agent analysis and human approvals in one auditable workflow.',
      technologies: ['Python', 'FastAPI', 'Docker', 'SQLite'],
      repository: 'https://github.com/BeyondBug/Concord',
      demo: '',
      sources: ['https://github.com/BeyondBug/Concord#readme']
    },
    vigilentops: {
      name: 'VigilentOps',
      summary: 'A self-hosted scanning lab with CVE enrichment and human-reviewed fix proposals.',
      technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Celery', 'Docker'],
      repository: 'https://github.com/BeyondBug/VigilentOps',
      demo: '',
      sources: ['https://github.com/BeyondBug/VigilentOps#readme']
    },
    terrasecure: {
      name: 'TerraSecure',
      summary: 'Machine learning for finding infrastructure-as-code misconfigurations.',
      technologies: ['Python', 'XGBoost'],
      repository: 'https://github.com/BeyondBug/TerraSecure',
      demo: '',
      attribution: 'Organization fork of JashwanthMU/TerraSecure.',
      sources: ['https://github.com/BeyondBug', 'https://github.com/JashwanthMU/TerraSecure#readme']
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
