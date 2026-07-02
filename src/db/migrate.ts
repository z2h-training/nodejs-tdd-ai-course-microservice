import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pool } from './pool';

const migrationsDir = path.join(__dirname, 'migrations');

async function migrate() {
  const files = (await readdir(migrationsDir))
    .filter((file) => file.endsWith('.sql'))
    .sort();

  console.log(`Found ${files.length} migration file(s).`);

  for (const file of files) {
    const sql = await readFile(path.join(migrationsDir, file), 'utf8');

    console.log(`Running migration: ${file}`);
    await pool.query(sql);
    console.log(`Finished migration: ${file}`);
  }

  console.log('Migrations finished successfully.');
}

migrate()
  .then(async () => {
    await pool.end();
  })
  .catch(async (error) => {
    console.error('Migration failed.');
    console.error(error);
    await pool.end();
    process.exit(1);
  });
