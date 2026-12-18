import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

function my() {
	const url =
		process.env.DATABASE_URL ||
		'mysql://afraadmin:@1234@localhost:3306/afrana';
	const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });
	prisma.accessToken.findMany({ include: { user: true } });
}
