This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## TiDB Cloud

Set the following server-side variables in `.env.local` or in your deployment environment. Use the host, username, and password from the TiDB Cloud connection dialog.

```dotenv
MYSQL_HOST=your-gateway.tidbcloud.com
MYSQL_PORT=4000
MYSQL_USER=your-prefix.root
MYSQL_PASSWORD=
MYSQL_CONNECTION_DATABASE=sys
MYSQL_DATABASE=anwatrans
MYSQL_SSL=true
```

Fill in `MYSQL_PASSWORD` and restart the app to connect. Escape a literal `$` as `\$` when entering the password in a Next.js environment file. The app uses bundled data for reads while the password is blank.

`MYSQL_CONNECTION_DATABASE` selects `sys` when opening the connection. The app creates and queries its cars, packages, and bookings tables in `MYSQL_DATABASE`. If `MYSQL_CONNECTION_DATABASE` is omitted, the driver connects directly to `MYSQL_DATABASE`. [TiDB database schemas](https://docs.pingcap.com/tidbcloud/database-schema-concepts/)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
