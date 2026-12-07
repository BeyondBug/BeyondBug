import type { Achievement } from './types';
import { members } from './seed';

const allFounders = members;
const harish = members.filter(member => member.slug === 'harish-kumar');

// Reviewed public-source snapshot, 2026-12-07. Reported results remain labelled.
// When a CMS is configured, its published records remain the source of truth.
export const researchedAchievements: Achievement[] = [
  {
    _id: 'achievement-secleaf-q4-2026',
    title: 'SecLeaf Q4 CTF 2026',
    date: '2026-10-31',
    endDate: '2026-11-01',
    category: 'CTF',
    result: '1st place · 7,507 points',
    description: 'BeyondBug’s published team announcement names all four founders in this first-place result. The competition spanned forensics, reversing, cryptography, OSINT, web, hardware, IoT and quantum security.',
    organizer: 'SecLeaf',
    evidence: 'https://in.linkedin.com/in/kadhiravan-e-g',
    sourceUrls: ['https://ctf.secleaf.tech/'],
    evidenceLabel: 'BeyondBug announcement on LinkedIn',
    verificationStatus: 'reported',
    classification: 'Team',
    members: allFounders,
  },
  {
    _id: 'achievement-lun4r-finals-2026',
    title: 'LUN4R CTF 2026 — Finals',
    date: '2026-10-03',
    endDate: '2026-10-04',
    category: 'CTF',
    result: '11th place · 1,150 points',
    description: 'BeyondBug competed in the 24-hour on-site final in Thiruvananthapuram. The CTFtime result and Karan’s public recap identify the team and its final placing.',
    organizer: 'ROOT RIET',
    evidence: 'https://ctftime.org/event/3465',
    sourceUrls: ['https://in.linkedin.com/in/rj-karan'],
    evidenceLabel: 'CTFtime final scoreboard',
    verificationStatus: 'verified',
    classification: 'Team',
    members: allFounders,
  },
  {
    _id: 'achievement-lun4r-qualifiers-2026',
    title: 'LUN4R CTF 2026 — Qualifiers',
    date: '2026-09-20',
    category: 'CTF',
    result: '26th place · 2,799 points · finals qualification',
    description: 'A 12-hour qualifier earned BeyondBug a place among the top 30 teams advancing to the on-site final. All four founders are named in the team’s announcement.',
    organizer: 'ROOT RIET',
    evidence: 'https://ctftime.org/event/3435',
    sourceUrls: ['https://in.linkedin.com/in/harish-kumar-vs'],
    evidenceLabel: 'CTFtime qualifier scoreboard',
    verificationStatus: 'verified',
    classification: 'Team',
    members: allFounders,
  },
  {
    _id: 'achievement-harish-apocalypse-2026',
    title: 'Cyber Apocalypse CTF 2026',
    year: 2026,
    category: 'CTF',
    result: 'Team rank 310 / 6,744 · 43,250 points',
    description: 'Harish reports participating with X3n_F0rc3, whose team solved 105 of 136 challenges. This record recognises his participation with that team; it is not a BeyondBug team result or an individual ranking.',
    organizer: 'Hack The Box',
    evidence: 'https://in.linkedin.com/in/harish-kumar-vs',
    evidenceLabel: 'Harish’s public LinkedIn announcement',
    verificationStatus: 'reported',
    classification: 'Individual',
    externalTeam: 'X3n_F0rc3',
    members: harish,
  },
];

export function achievementDateLabel(record: Achievement): string {
  if (!record.date) return record.year ? String(record.year) : 'Date awaiting confirmation';
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' };
  const start = new Date(`${record.date}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return record.year ? String(record.year) : 'Date awaiting confirmation';
  const label = start.toLocaleDateString('en-GB', options);
  if (!record.endDate) return label;
  const end = new Date(`${record.endDate}T00:00:00Z`);
  return Number.isNaN(end.getTime()) ? label : `${label} – ${end.toLocaleDateString('en-GB', options)}`;
}
