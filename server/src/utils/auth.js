import { createHash } from 'node:crypto';
import prisma from './prisma.js';

// Tokens are 32-char high-entropy random strings, so a SHA-256 digest is a
// safe one-way lookup key. (The previous implementation stored bcrypt hashes
// and ran bcrypt.compareSync over EVERY access token on every request —
// dozens of synchronous bcrypt rounds per request, blocking the event loop
// and adding ~2s of latency that grew with the table.)
export const hashToken = token =>
	createHash('sha256').update(token).digest('hex');

export const getUserFromToken = async token => {
	return await prisma.accessToken.findFirst({
		where: { hashed: hashToken(token) },
		select: {
			id: true,
			user: {
				select: {
					username: true,
					role: true,
					id: true,
				},
			},
		},
	});
};
