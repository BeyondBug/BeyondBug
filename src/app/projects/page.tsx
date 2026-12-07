import {PageIntro} from '@/components/ui/Shell';
import {ProjectList} from '@/components/ui/Collections';
import {getProjects} from '@/lib/content';
export const metadata={title:'The Arsenal',alternates:{canonical:'/projects'}};
export default async function Projects(){return <main id="main" className="page-content"><PageIntro eyebrow="THE ARSENAL" title="Built in the wild. Open to the world." description="Our public experiments in cybersecurity, cloud, AI and development. Forks and collaborative contributions are labelled with their upstream origins."/><ProjectList projects={await getProjects()}/></main>}
