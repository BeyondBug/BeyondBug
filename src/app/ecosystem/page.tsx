import {PageIntro} from '@/components/ui/Shell';
import BugEngine from '@/components/bugs/BugEngine';
export const metadata={title:'The Living Ecosystem',alternates:{canonical:'/ecosystem'}};
export default function Ecosystem(){return <main id="main" className="page-content"><PageIntro eyebrow="THE LIVING ECOSYSTEM" title="A little life between the lines." description="Original procedural inhabitants, drawn with code. Ants, beetles, ladybugs, fireflies, spiders and centipedes wander, rest and respond to your presence."/><BugEngine exhibit/><p style={{marginTop:30}}>Switch to Skeleton to see articulated joints, or pause to inspect their anatomy. Reduced-motion preferences show a static field. This is a stylized simulation, not an exact biological model.</p></main>}
