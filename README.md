# Tahiel Pedevilla — Portfolio

Personal portfolio for freelance web development work with agencies and marketing teams.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## Local development

Requires Node.js 20.9 or later and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The contact form uses Resend. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` before testing form submissions.

## Production

```bash
pnpm build
pnpm start
```
