import {PageIntro} from '@/components/ui/Shell';
import {PostList} from '@/components/ui/Collections';
import {getPosts} from '@/lib/content';
export const metadata={title:'Field Notes',alternates:{canonical:'/blog',types:{'application/rss+xml':'/rss.xml'}}};
export default async function Blog(){return <main id="main" className="page-content"><PageIntro eyebrow="THE FIELD NOTES" title="Discoveries deserve to be shared." description="Dispatches from the BeyondBug ecosystem. Cybersecurity research, CTF write-ups, cloud experiments and the lessons in between."/><PostList posts={await getPosts()}/></main>}
