import { Home } from '@/components/Home';
import { getActivity } from '@/lib/github';
import { getSite } from '@/lib/store';
export default async function Page() {
  const { show, links, activity } = await getSite();
  return <Home activity={show.github ? getActivity(links.github, activity.since) : null} />;
}
