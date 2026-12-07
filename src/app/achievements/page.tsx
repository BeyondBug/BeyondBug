import {PageIntro} from '@/components/ui/Shell';
import {AchievementList} from '@/components/ui/Collections';
import {getAchievements} from '@/lib/content';
export const metadata={title:'The Hall of Flags',alternates:{canonical:'/achievements'}};
export default async function Achievements(){return <main id="main" className="page-content"><PageIntro eyebrow="THE HALL OF FLAGS" title="Every discovery leaves a mark." description="Competition results, research milestones and community contributions. Each published record includes evidence and the people who earned it."/><AchievementList achievements={await getAchievements()}/></main>}
