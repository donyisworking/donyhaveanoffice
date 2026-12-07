# Virtual Office — Cat Workers 🐱

Kantor virtual soft-3D isometrik: karakter **kucing** yang berjalan masuk, duduk
di meja, bekerja, istirahat kopi, dan menaruh hasil di mailbox. Berjalan di
browser lewat server lokal di komputer Anda.

Proyek ini adalah turunan dari **The Roving Office** (Atlassian, Apache-2.0),
dengan karakter diubah menjadi kucing dan logo pihak ketiga dibuang. Lihat
[`CREDITS.md`](CREDITS.md) dan [`LICENSE`](LICENSE).

## Cara menjalankan (paling mudah)

**Dobel-klik `start-office.bat`.**

Sebuah jendela hitam akan terbuka (itu servernya — jangan ditutup selama dipakai),
lalu browser otomatis membuka office di:

```
http://localhost:8080/office/D0NY-4869
```

Untuk mematikan, tutup jendela hitam itu.

> Butuh **Node.js** terpasang. Kalau belum ada, pasang dari https://nodejs.org
> (versi LTS). Three.js sudah dibundel di `vendor/`, jadi **tidak perlu**
> `npm install` untuk menjalankan office.

## Menjalankan manual (lewat terminal)

```bash
node server.cjs 8080
```

Lalu buka `http://localhost:8080/office/D0NY-4869`.

## Status & rencana

- [x] Basis soft-3D (fork The Roving Office)
- [x] Karakter jadi kucing (telinga, ekor, warna bulu natural)
- [x] Logo pihak ketiga dibuang (legal untuk redistribusi)
- [x] Satu-klik `start-office.bat`
- [ ] Peran kucing untuk konten (Penulis / Editor / Publisher)
- [ ] Sambung AI (Qwen via OpenRouter) untuk menulis skrip
- [ ] Buat video dari skrip
- [ ] Publish ke Instagram

## Arsip

Prototipe office lama (satu file HTML) disimpan di [`archive/`](archive/).

## Lisensi

Kode: Apache-2.0 (lihat [`LICENSE`](LICENSE), [`NOTICE`](NOTICE),
[`THIRD_PARTY_NOTICES.txt`](THIRD_PARTY_NOTICES.txt)).
