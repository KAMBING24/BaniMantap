// Postgres lokal TANPA Docker, khusus pengembangan di komputer ini.
// Jalankan:  npm run db:dev   (biarkan jendelanya terbuka)
// Di VPS tetap memakai service `db` di docker-compose.yml.
import EmbeddedPostgres from 'embedded-postgres';
import { existsSync } from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve('.pgdata-dev');
const firstRun = !existsSync(path.join(dataDir, 'PG_VERSION'));

const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: 'bani',
  password: 'banimantap',
  port: 5432,
  persistent: true,
  // UTF-8 wajib: bawaan Windows (WIN1252) menolak karakter khusus pada nama warga
  initdbFlags: ['--encoding=UTF8', '--locale=C'],
});

if (firstRun) await pg.initialise();
await pg.start();
if (firstRun) await pg.createDatabase('bani_mantap');
console.log('[db:dev] Postgres siap di localhost:5432 (db bani_mantap). Ctrl+C untuk berhenti.');

const stop = async () => {
  await pg.stop();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
setInterval(() => {}, 1 << 30);
