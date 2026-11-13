// Salin aset & data PUBLIK dari web N8N ke proyek Next.js.
//   node scripts/sync-n8n.mjs  [folder web N8N]
// Data penerima bantuan (pip_*.json, kip, rutilahu, pelatihan_peserta, disabilitas)
// SENGAJA TIDAK disalin: itu masuk database lewat `npm run db:import` dan hanya dibaca server.
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2] || 'H:/N8N/WEB BANI MANTAP/web';
const ROOT = process.cwd();

// Data yang boleh dibaca halaman (dibaca di server dari folder content/, bukan public/)
const DATA_PUBLIK = ['berita_data.json', 'metrics_summary.json', 'dapil5_boundaries.json', 'bongsor_layanan.json', 'pelatihan_data.json'];

function copyFile(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function copyDir(from, to, filter = () => true) {
  if (!fs.existsSync(from)) return 0;
  let n = 0;
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name);
    const b = path.join(to, e.name);
    if (e.isDirectory()) n += copyDir(a, b, filter);
    else if (filter(e.name)) {
      copyFile(a, b);
      n++;
    }
  }
  return n;
}

let total = 0;
for (const f of DATA_PUBLIK) {
  const a = path.join(SRC, 'data', f);
  if (fs.existsSync(a)) {
    copyFile(a, path.join(ROOT, 'content', f));
    total++;
  } else console.warn(`[lewati] data/${f} tidak ada`);
}
// Gambar: WebP/JPG saja (PNG besar tidak dipakai lagi)
total += copyDir(path.join(SRC, 'assets', 'img'), path.join(ROOT, 'public', 'img'), (n) => /\.(webp|jpe?g|svg)$/i.test(n));
// Media IG (video/sampul) — besar, tidak masuk git
total += copyDir(path.join(SRC, 'media'), path.join(ROOT, 'public', 'media'));
console.log(`[sync-n8n] ${total} file disalin dari ${SRC}`);
