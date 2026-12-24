# Website Undangan Pernikahan — Luxury Minimalist

Website statis HTML, CSS, dan JavaScript. Bisa di-host gratis di Netlify atau GitHub Pages.

## Cara menjalankan
1. Ekstrak folder `wedding-invitation`.
2. Buka folder di Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau klik dua kali file tersebut.

## Yang wajib diganti sebelum dipublikasikan
Cari dan ganti contoh data berikut di `index.html`:
- Aruna Putri dan Raka Pratama (nama mempelai)
- Nama orang tua
- Tanggal, jam, alamat acara
- Tautan Google Maps
- Nomor rekening dan nama pemilik rekening
- Foto contoh di CSS dan galeri

Di `js/script.js`, ubah:
- `whatsappNumber` menjadi nomor WhatsApp RSVP dengan kode negara, misalnya 62812xxxxxxx.
- `weddingDate` menjadi tanggal dan jam akad yang benar dengan zona waktu `+07:00`.

## Foto
- Foto profil mempelai: ganti URL `background-image` `.portrait-groom` dan `.portrait-bride` di `css/style.css`.
- Foto cover: ganti URL background `.cover`.
- Galeri: ganti URL pada `data-full` di `index.html` dan URL background `.gallery-one` sampai `.gallery-four` di `css/style.css`.
- Gunakan foto milik sendiri atau foto yang memiliki izin penggunaan. Foto online yang disediakan saat ini hanya contoh visual.

## Musik
Letakkan file MP3 yang Anda punya izin untuk gunakan di:
`assets/music/background.mp3`

Browser baru akan memutar musik setelah pengunjung menekan tombol Buka Undangan.

## RSVP
Form RSVP saat ini mengarahkan jawaban ke WhatsApp melalui `wa.me`. Ini tidak menyimpan data otomatis ke database. Untuk rekap terpusat, integrasikan Google Sheets, Formspree, atau backend sendiri.

## Personalisasi nama tamu
Gunakan format:
`https://alamat-website-anda/?to=Nama%20Tamu`
Contoh:
`https://contoh.netlify.app/?to=Bapak%20Ahmad`

## Hosting gratis
### Netlify
1. Buka https://app.netlify.com/drop
2. Seret folder website yang berisi `index.html` ke area deploy.
3. Netlify akan memberikan URL publik.
4. Tes URL tersebut dari HP.

### GitHub Pages
1. Buat repository GitHub dan unggah isi folder.
2. Buka Settings → Pages.
3. Pilih branch `main` dan folder `/root`, lalu Save.
4. Tunggu alamat website diterbitkan.

Pastikan seluruh placeholder sudah diganti sebelum tautan dibagikan.
