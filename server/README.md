# AFRA Electronic Dossier — Backend

Express REST API with Prisma ORM 7 (Rust-free client) and MySQL.

## Getting started

```bash
npm install
npm run generate   # generates the Prisma client
npm run dev        # starts the API server on port 4000
```

## Database

Connection is read from the `DATABASE_URL` environment variable (a `.env` file
next to `package.json` works), e.g.:

```
DATABASE_URL="mysql://user:password@localhost:3306/afrana"
```

If unset, the previous default `mysql://afraadmin:@1234@localhost:3306/afrana`
is used. Prisma CLI settings (schema path, migrations path, seed command) live
in `prisma.config.mjs`.

### Scripts

```bash
npm run generate   # prisma generate
npm run reset      # prisma db push --force-reset && prisma generate && prisma db seed
npx prisma db seed # re-run the seed only
```

The seed (`prisma/seed.js`) creates sample users, patients, dossiers and
receptions. One of the seeded users is a SuperAdmin — see the seed file for the
username (the password is bcrypt-hashed there).

## Stack

- Express 5
- Prisma 7 + `@prisma/adapter-mariadb` (driver adapter, no Rust engines)
- bcrypt 6, multer 2, uuid 14, cors, randomstring, jalali-moment
- `@faker-js/faker` (seed data, dev dependency)
