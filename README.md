# Ziad Sabry, portfolio

**Live: https://ziad-portfolio-xi.vercel.app**

Personal site of Ziad Sabry, Founder & Builder at Cyreax. English and Arabic, dark and light, with a private dashboard at `/admin` that edits everything on the page.

Built with JavaScript, Next.js 16, React 19 and Postgres. Plain CSS, no UI library.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:4310
```

Without `DATABASE_URL`, edits are saved in `./data` on your own machine. Set it to a Neon or Supabase connection string when deploying.

## Credits

The envelope, the GitHub activity grid and the paper-plane contents list are adapted from [Rare UI](https://rareui.com). Their license is in `components/rare/LICENSE`.

Product names, logos, photos and screenshots belong to their owners.
