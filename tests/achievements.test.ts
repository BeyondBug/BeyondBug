import { describe, expect, it } from 'vitest';
import { achievementDateLabel, researchedAchievements } from '../src/lib/achievements';

describe('researched achievement publication', () => {
  it('attributes the external Apocalypse team result only to the named participant', () => {
    const record = researchedAchievements.find(a => a.externalTeam === 'X3n_F0rc3')!;
    expect(record.members?.map(member => member.slug)).toEqual(['harish-kumar']);
    expect(record.classification).toBe('Individual');
    expect(record.verificationStatus).toBe('reported');
    expect(record.result).toContain('Team rank');
  });
  it('uses only a year when the exact date is not verified', () => {
    const record = researchedAchievements.find(a => a.externalTeam === 'X3n_F0rc3')!;
    expect(record.date).toBeUndefined();
    expect(achievementDateLabel(record)).toBe('2026');
  });
  it('keeps source evidence and dates distinguishable from reported rankings', () => {
    const record = researchedAchievements.find(a => a.title === 'SecLeaf Q4 CTF 2026')!;
    expect(record.verificationStatus).toBe('reported');
    expect(record.members).toHaveLength(4);
    expect(record.sourceUrls).toContain('https://ctf.secleaf.tech/');
    expect(achievementDateLabel(record)).toContain('31 Oct 2026');
    expect(achievementDateLabel(record)).toContain('1 Nov 2026');
  });
});
