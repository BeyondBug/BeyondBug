import {PageIntro} from '@/components/ui/Shell';
import {MemberList} from '@/components/ui/Collections';
import {getMembers} from '@/lib/content';
export const metadata={title:'Meet the Swarm',alternates:{canonical:'/team'}};
export default async function Team(){return <main id="main" className="page-content"><PageIntro eyebrow="MEET THE SWARM" title="Independent minds. Collective instinct." description="Four friends connected by curiosity, cybersecurity and the drive to build something together."/><MemberList members={await getMembers()}/></main>}
