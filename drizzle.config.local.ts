import { defineConfig } from 'drizzle-kit';
import * as fs from 'fs';
import * as path from 'path';

// Find the local D1 database file
const wranglerStatePath = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject';
let dbUrl = 'file:.wrangler/state/local.db';

if (fs.existsSync(wranglerStatePath)) {
	const files = fs.readdirSync(wranglerStatePath);
	const sqliteFile = files.find(f => f.endsWith('.sqlite'));
	if (sqliteFile) {
		dbUrl = `file:${path.join(wranglerStatePath, sqliteFile)}`;
	}
}

export default defineConfig({
	schema: './worker/database/schema.ts',
	out: './migrations',
	dialect: 'sqlite',
	dbCredentials: {
		url: dbUrl,
	},
	verbose: true,
	strict: true,
});
