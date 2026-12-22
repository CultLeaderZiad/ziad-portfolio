const kept = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];

export default {
  images: { unoptimized: true },
  serverExternalPackages: ['sharp', 'postgres'],
  // Files in /public never change between visits, so browsers may keep them instead of asking every time.
  headers: async () => [{ source: '/:folder(logos|brand|flow|edu|shots)/:file*', headers: kept }],
};
