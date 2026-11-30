import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ftp from 'basic-ftp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = process.env.CI ? process.env : Object.fromEntries(
  (await readFile(path.join(root, '.env.deploy'), 'utf8'))
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'))
    .map(line => line.split(/=(.*)/s).slice(0, 2)),
);

for (const key of ['FTP_HOST', 'FTP_PORT', 'FTP_USER', 'FTP_PASSWORD', 'FTP_REMOTE_DIR']) {
  if (!config[key]) throw new Error(`Missing deployment setting: ${key}`);
}

const client = new ftp.Client();

try {
  await client.access({
    host: config.FTP_HOST,
    port: Number(config.FTP_PORT),
    user: config.FTP_USER,
    password: config.FTP_PASSWORD,
  });
  await client.ensureDir(config.FTP_REMOTE_DIR);
  await client.uploadFromDir(path.join(root, 'dist'));
  console.log(`Deployed to ${config.FTP_REMOTE_DIR}`);
} finally {
  client.close();
}
