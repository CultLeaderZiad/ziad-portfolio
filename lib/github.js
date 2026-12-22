import 'server-only';
const opt = { next: { revalidate: 86400 }, headers: { 'user-agent': 'portfolio-site' } };
const get = (u) => fetch(u, { ...opt, signal: AbortSignal.timeout(6000) });

/** Public GitHub numbers for the profile linked on the site, read once a day. Null when GitHub cannot be read. */
export async function getActivity(profile, since) {
  const user = profile.match(/^https:\/\/(?:www\.)?github\.com\/([a-z\d-]{1,39})\/?$/i)?.[1];
  if (!user) return null;
  try {
    const r = await get(`https://github.com/users/${user}/contributions`);
    if (!r.ok) return null;
    const html = await r.text();
    const count = new Map([...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)].map((m) => [m[1], m[2] === 'No' ? 0 : Number(m[2].replace(/,/g, ''))]));
    const days = [...html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)]
      .flatMap(([td]) => {
        const at = (k) => td.match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? '';
        return at('data-date') ? [{ d: at('data-date'), n: count.get(at('id')) ?? 0, l: Math.min(4, Number(at('data-level')) || 0) }] : [];
      })
      .sort((a, b) => (a.d < b.d ? -1 : 1));
    if (days.length < 300) return null;
    return { total: days.reduce((s, x) => s + x.n, 0), days, repos: await topRepos(user, since).catch(() => []) };
  } catch {
    return null;
  }
}
async function topRepos(user, since) {
  const from = /^\d{4}-\d\d-\d\d$/.test(since) ? `&since=${since}T00:00:00Z` : '';
  const r = await get(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`);
  if (!r.ok) return [];
  const list = (await r.json()).filter((x) => !x.fork && x.name.toLowerCase() !== user.toLowerCase()).slice(0, 8);
  const rows = await Promise.all(
    list.map(async (x) => {
      const c = await get(`https://api.github.com/repos/${user}/${x.name}/commits?per_page=1&author=${user}${from}`);
      const last = c.headers.get('link')?.match(/[?&]page=(\d+)>; rel="last"/)?.[1];
      return { name: x.name, url: x.html_url, commits: !c.ok ? 0 : last ? Number(last) : (await c.json()).length };
    }),
  );
  return rows
    .filter((x) => x.commits > 1)
    .sort((a, b) => b.commits - a.commits)
    .slice(0, 5);
}
