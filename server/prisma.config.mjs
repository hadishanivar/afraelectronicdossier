import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// The database URL can be provided via the DATABASE_URL environment variable
// (e.g. in a .env file). The fallback keeps the previous hardcoded default.
const url =
	process.env.DATABASE_URL ||
	'mysql://afraadmin:@1234@localhost:3306/afrana';

export default defineConfig({
	schema: 'prisma/schema.prisma',
	migrations: {
		path: 'prisma/migrations',
		seed: 'node prisma/seed.js',
	},
	datasource: {
		url,
	},
});
