# AI Chatbot dengan Gemini API

Aplikasi web chatbot AI yang menggunakan Google Gemini API untuk memberikan respons cerdas dan natural.

## 🚀 Fitur

- ✨ Interface modern dan responsif
- 🤖 Integrasi dengan Google Gemini AI
- 💬 Real-time chat experience
- 📱 Mobile-friendly design
- ⚡ Loading indicators dan animasi smooth
- 🎨 Design yang elegan dengan gradient background
- 🔒 Safety settings untuk konten yang aman
- 📝 Format teks dengan markdown support
- ☁️ **Ready for Vercel deployment**

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur aplikasi
- **CSS3** - Styling dengan modern design
- **JavaScript ES6+** - Logika aplikasi dan API integration
- **Google Gemini API** - AI language model
- **Vercel Serverless Functions** - Backend API handling
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Inter font)

## 📁 Struktur Proyek

```
/
├── api/
│   └── gemini.js       # Vercel serverless function
├── index.html          # File HTML utama
├── style.css           # Styling dan responsive design
├── script.js           # JavaScript untuk fungsi chatbot
├── vercel.json         # Konfigurasi Vercel
├── package.json        # Dependencies dan scripts
├── .env.example        # Template environment variables
└── README.md           # Dokumentasi proyek
```

## 🚀 Cara Menjalankan

### Local Development
1. **Clone proyek ini**
2. **Buka file `index.html` di browser**
3. **Mulai chat dengan AI assistant**

### Deploy ke Vercel
1. **Fork atau clone repository ini**
2. **Connect dengan Vercel:**
   - Masuk ke [vercel.com](https://vercel.com)
   - Import project dari GitHub
   - Pilih repository ini
3. **Set Environment Variable:**
   - Di Vercel dashboard, masuk ke project settings
   - Tambahkan environment variable:
     ```
     GEMINI_API_KEY = AIzaSyCKL8eHPo_zf3w3vkqB5vtypp5hn9oV1dI
     ```
4. **Deploy!** Vercel akan otomatis deploy aplikasi

### Persyaratan
- Browser modern (Chrome, Firefox, Safari, Edge)
- Koneksi internet aktif
- API key Gemini yang valid

## 💡 Cara Menggunakan

1. Ketik pesan Anda di kolom input
2. Tekan Enter atau klik tombol kirim
3. Tunggu respons dari AI assistant
4. Lanjutkan percakapan sesuai kebutuhan

## 🎨 Fitur UI/UX

- **Responsive Design**: Bekerja dengan sempurna di desktop dan mobile
- **Typing Indicator**: Menampilkan indikator saat AI sedang mengetik
- **Message Timestamps**: Setiap pesan memiliki timestamp
- **Smooth Animations**: Animasi yang halus untuk pengalaman yang menyenangkan
- **Auto-scroll**: Otomatis scroll ke pesan terbaru
- **Focus Effects**: Visual feedback untuk interaksi user

## 🔧 Konfigurasi

### Untuk Local Development
API key sudah dikonfigurasi dalam serverless function. Jika ingin testing local dengan API key berbeda, buat file `.env.local`:

```bash
GEMINI_API_KEY=your_new_api_key_here
```

### Untuk Production (Vercel)
Set environment variable di Vercel dashboard:
- Variable name: `GEMINI_API_KEY`
- Value: `your_gemini_api_key`

## 🔒 Keamanan

- **API key tersembunyi**: API key tidak expose di frontend
- **CORS configured**: Proper CORS handling untuk production
- **Safety settings**: Filter konten berbahaya dari AI
- **Serverless**: Menggunakan Vercel serverless functions

Kategori safety yang difilter:
- HARM_CATEGORY_HARASSMENT
- HARM_CATEGORY_HATE_SPEECH  
- HARM_CATEGORY_SEXUALLY_EXPLICIT
- HARM_CATEGORY_DANGEROUS_CONTENT

## 📱 Responsive Breakpoints

- **Desktop**: 768px+
- **Tablet**: 768px - 480px
- **Mobile**: 480px-

## 🎯 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 🐛 Troubleshooting

### Chatbot tidak merespons
- Periksa koneksi internet
- Pastikan API key valid di environment variables
- Cek Network tab di browser untuk error API
- Cek Vercel function logs jika di production

### Error saat deploy ke Vercel
- Pastikan `vercel.json` ada di root folder
- Set environment variable `GEMINI_API_KEY` di Vercel dashboard
- Pastikan API key valid dan memiliki akses ke Gemini API

### Tampilan tidak sesuai
- Pastikan browser mendukung CSS modern
- Refresh halaman dan clear cache
- Cek console untuk JavaScript errors

## 🚀 Deploy Commands

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy to Vercel
vercel

# Or push to GitHub dan auto-deploy via Vercel dashboard
git add .
git commit -m "Deploy chatbot"
git push origin main
```

## 📞 Support

Jika mengalami masalah atau memiliki pertanyaan, silakan buat issue di repository ini.

## 📄 License

Proyek ini dibuat untuk tujuan edukasi dan demonstrasi.

---

**Dibuat dengan ❤️ menggunakan Google Gemini AI + Vercel** ⚡