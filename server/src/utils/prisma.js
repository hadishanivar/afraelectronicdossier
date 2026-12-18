import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

// The database URL can be provided via the DATABASE_URL environment variable
// (e.g. in a .env file). The fallback keeps the previous hardcoded default.
const url =
	process.env.DATABASE_URL ||
	'mysql://afraadmin:@1234@localhost:3306/afrana';

// PrismaClient is attached to the `global` object in development to prevent
// exhausting your database connection limit.
//
// Learn more:
// https://pris.ly/d/help/next-js-best-practices

const globalForPrisma = global;

const adapter = new PrismaMariaDb(url);

const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
