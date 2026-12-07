require('dotenv').config();
const express = require('express');
const os = require('os');
const kelas = require('./data/kelas.json');

const app = express();
require('./lib/auth')(app, { brand: 'Rumah Kreatif UMKM', warna: '#b45309', slogan: 'Pelatihan foto produk, jualan online, dan pembukuan sederhana.', loginBg: '', aksi: {} });
app.use(express.static(require('path').join(__dirname, 'public')));
const PORT = process.env.APP_PORT || 4002;
const HOST = process.env.APP_HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const F1 = `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_1}`;
const F2 = `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_2}`;

function halaman(crumb, isi) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Rumah Kreatif UMKM</title><link rel="stylesheet" href="/style.css"></head><body>
  <div class="top"><div class="logo">Rumah Kreatif UMKM<span>Pelatihan Digital</span></div><div class="who">peserta_01 &middot; replika <b>${os.hostname()}</b></div></div>${crumb === 'Beranda' ? `<section class="hero"><div class="hin"><div><h2>Naik Kelas Bersama UMKM</h2><p>Pelatihan foto produk, jualan online, dan pembukuan sederhana.</p><div class="chips"><span>Gratis untuk UMKM</span><span>Bersertifikat</span><span>Kelas kecil</span></div></div><svg viewBox="0 0 150 150"><path d="M30 50h90l-8 80H38z"/><path d="M55 50V40a20 20 0 0 1 40 0v10" fill="none" stroke="#fff" stroke-width="8"/></svg></div></section>` : ''}
  <div class="crumb">${crumb}</div><div class="wrap"><div>${isi}</div><div>
    <div class="blk"><h4>Berkas</h4><a href="${F1}" target="_blank">Modul</a><a href="${F2}" target="_blank">Kumpulkan tugas</a></div>
    <div class="blk"><h4>Info</h4>Sertifikat dibagikan setelah sesi terakhir.</div></div></div></body></html>`;
}

app.get('/', (req, res) => {
  const daftar = kelas.map(m => `<a class="course" href="/k/${m.kode}"><span class="k">${m.kode}</span>
    <span><b>${m.nama}</b><small>${m.ket} &middot; ${m.sesi.length} sesi</small></span></a>`).join('');
  res.send(halaman('Beranda', `<h1>Program pelatihan</h1>${daftar}`));
});

app.get('/k/:kode', (req, res) => {
  const m = kelas.find(x => x.kode === req.params.kode);
  if (!m) return res.status(404).send(halaman('<a href="/">Beranda</a>', '<div class="err">Data tidak ditemukan.</div>'));
  const sesi = m.sesi.map((s, i) => `<div class="week"><span class="n">Sesi ${i + 1}</span><span class="t">${s}</span><a href="${F1}" target="_blank">Materi</a></div>`).join('');
  res.send(halaman(`<a href="/">Beranda</a> / ${m.nama}`, `<h1>${m.nama}</h1>${sesi}<a class="btn" href="${F2}" target="_blank">Kumpulkan tugas</a>`));
});

app.get('/health', (req, res) => res.json({ status: 'ok', replika: os.hostname() }));
app.listen(PORT, HOST, () => console.log(`Rumah Kreatif UMKM berjalan di http://${HOST}:${PORT}`));
