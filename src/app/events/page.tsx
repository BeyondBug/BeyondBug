import {PageIntro} from '@/components/ui/Shell';
import {EventList} from '@/components/ui/Collections';
import {getEvents} from '@/lib/content';
export const metadata={title:'Community & Events',alternates:{canonical:'/events'}};
export default async function Events(){return <main id="main" className="page-content"><PageIntro eyebrow="BEYOND THE COLLECTIVE" title="A stronger forest grows together." description="Technical workshops, cloud sessions, meetups and knowledge shared. Explore the community around BeyondBug."/><EventList events={await getEvents()}/></main>}
