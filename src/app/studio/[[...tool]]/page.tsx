import type {Metadata} from 'next';
import {sanityReady} from '@/lib/urls';
import {PageIntro} from '@/components/ui/Shell';
import Studio from './studio';
export const metadata:Metadata={title:'Studio',robots:{index:false,follow:false}};
export default function StudioPage(){return sanityReady()?<main id="main" className="studio-shell"><Studio/></main>:<main id="main" className="page-content"><PageIntro eyebrow="FOREST CONTROL" title="Connect your content lake." description="The Sanity Studio is not configured yet. Set the public project ID and dataset, invite the four founders in Sanity Manage, and configure the signed publishing webhook. See CMS_GUIDE.md."/><p>Content editing requires authenticated Sanity project membership. This installation does not store administrative content in your browser.</p></main>}
