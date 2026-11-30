# Shortly

A small personal URL shortener. Sign in, turn a long URL into a short `/r/slug` link, copy it, scan its QR code, and see daily click counts. Light, dark and system themes.

## Features

- Email and password authentication (Better Auth)
- Create, edit and delete short links with custom slugs
- Optional expiry and enable/disable toggle per link
- Dashboard with search, filters and pagination
- Per-link analytics with a daily clicks chart and date range
- QR code for every link
- Dedicated pages for disabled, expired and missing links

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Base UI) · next-themes · React Hook Form + Zod · Recharts · qrcode.react · Better Auth · Prisma 7 + PostgreSQL

## Getting started

Requires Node.js 20+ and a PostgreSQL database.

```bash
npm install
cp .env.example .env
```

Set these values in `.env`:

| Variable             | Description                                                          |
| -------------------- | -------------------------------------------------------------------- |
| `DATABASE_URL`       | PostgreSQL connection string                                         |
| `BETTER_AUTH_URL`    | Public origin of the app, also used to build short URLs (`<origin>/r/<slug>`) |
| `BETTER_AUTH_SECRET` | Random secret, at least 32 characters                                |

Then apply the migrations and start the dev server:

```bash
npm run db:generate
npm run db:migrate
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command               | Purpose                              |
| --------------------- | ------------------------------------ |
| `npm run dev`         | Start the dev server                 |
| `npm run build`       | Production build                     |
| `npm run start`       | Run the production build             |
| `npm run lint`        | ESLint                               |
| `npm run typecheck`   | `tsc --noEmit`                       |
| `npm run db:generate` | Generate the Prisma client           |
| `npm run db:migrate`  | Run Prisma migrations (dev)          |
| `npm run db:studio`   | Open Prisma Studio                   |

## License

[MIT](LICENSE) © Kerolous Hany
