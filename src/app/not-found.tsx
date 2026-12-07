import Link from 'next/link';
import {PageIntro} from '@/components/ui/Shell';
export default function NotFound(){return <main id="main" className="page-content"><PageIntro eyebrow="404 / OFF THE TRAIL" title="Uncharted territory." description="This path hasn't been mapped yet. Let's find our way back to the forest."/><Link className="button primary" href="/">Return to the ecosystem</Link></main>}
