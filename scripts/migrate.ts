import fs from 'fs';
import path from 'path';
import { pool } from '../src/db';

async function main() {
  const file = path.join(__dirname, '..', 'migrations', '001_complete_schema.sql');
  const sql = fs.readFileSync(file, 'utf8');
  for (const statement of sql.split(/;\s*\n/).map((s) => s.trim()).filter(Boolean)) {
    await pool.query(statement);
  }
  console.log('Migration complete');
  await pool.end();
}
main().catch((err) => { console.error(err); process.exit(1); });
