# IMONA AKHROROVNA - Shaxsiy Blog Veb-sayti

Bu loyiha IMONA AKHROROVNA uchun yaratilgan shaxsiy blog veb-sayti. Sayt moda, dizayn va ijod mavzulariga bag'ishlangan.

## 📁 Fayl Tuzilishi

```
.
├── index.html      # Asosiy HTML fayl
├── styles.css      # Barcha CSS uslublar
├── script.js       # JavaScript funksiyalari
└── README.md       # Ushbu fayl
```

## 🚀 Qanday Ishlatish

1. **Loyihani ochish:**
   - Barcha fayllarni bir papkaga yuklang
   - `index.html` faylini brauzerda oching
   - Yoki lokal server ishga tushiring (masalan, Live Server, Python SimpleHTTPServer)

2. **Lokal server ishga tushirish:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (http-server)
   npx http-server
   ```

3. Brauzerda `http://localhost:8000` manzilini oching

## ✨ Xususiyatlar

- ✅ **Responsive dizayn** - Mobil, planshet va desktop qurilmalarda mukammal ishlaydi
- ✅ **Interaktiv menyu** - Hamburger menyu mobil qurilmalar uchun
- ✅ **Blog filtrlash** - Kategoriya bo'yicha blog postlarni filtrlash
- ✅ **Lightbox galereya** - Rasmlarni kattalashtirib ko'rish
- ✅ **Form validatsiya** - Client-side form tekshiruvi
- ✅ **Smooth scroll** - Yumshoq skroll effektlari
- ✅ **SEO optimizatsiya** - Meta teglar va semantik HTML
- ✅ **Accessibility** - Kirish imkoniyati uchun optimallashtirilgan

## 🎨 Dizayn

- **Asosiy rang:** Dark Blue (#0b3d91)
- **Fon ranglar:** Oq va kulrang neytral ranglar
- **Font:** Segoe UI (sistema fonti)
- **Layout:** Flexbox va CSS Grid

## 📸 Rasm Manbalari

Barcha rasmlar **Unsplash** dan olingan va bepul litsenziyaga ega. Quyida ishlatilgan rasmlar haqida ma'lumot:

### Hero Rasm
- **URL:** `https://images.unsplash.com/photo-1441986300917-64674bd600d8`
- **Manba:** Unsplash
- **Litsenziya:** Unsplash License (bepul, tijorat maqsadida ishlatish mumkin)

### Blog Post Rasmlari
1. **Moda dizayn:** `https://images.unsplash.com/photo-1441986300917-64674bd600d8`
2. **Interyer dizayn:** `https://images.unsplash.com/photo-1558618666-fcd25c85cd64`
3. **Ijodiy ish:** `https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0`
4. **Moda aksessuarlari:** `https://images.unsplash.com/photo-1490481651871-ab68de25d43d`
5. **Grafik dizayn:** `https://images.unsplash.com/photo-1586023492125-27b2c045efd7`
6. **Ijodiy loyiha:** `https://images.unsplash.com/photo-1516321318423-f06f85e504b3`

### About Bo'limi Rasm
- **URL:** `https://images.unsplash.com/photo-1494790108377-be9c29b29330`
- **Manba:** Unsplash
- **Litsenziya:** Unsplash License

## ⚠️ Rasm Litsenziyasi Eslatmasi

**Unsplash rasmlari:**
- Barcha Unsplash rasmlari [Unsplash License](https://unsplash.com/license) bo'yicha bepul
- Tijorat va shaxsiy loyihalarda ishlatish mumkin
- Mualliflik huquqini ko'rsatish majburiy emas, lekin tavsiya etiladi
- Rasmlarni o'zgartirish va modifikatsiya qilish mumkin

**Muqobil rasm manbalari:**
Agar Unsplash rasmlari ishlamasa yoki muqobil kerak bo'lsa, quyidagi bepul rasm manbalaridan foydalanish mumkin:
- [Pexels](https://www.pexels.com/) - Bepul, tijorat litsenziya
- [Pixabay](https://pixabay.com/) - Bepul, tijorat litsenziya
- [FreeRangeStock](https://freerangestock.com/) - Bepul, tijorat litsenziya

## 🔧 Texnik Tafsilotlar

- **HTML5:** Semantik markup
- **CSS3:** Flexbox, Grid, Animatsiyalar
- **JavaScript:** Vanilla JS (hech qanday kutubxona yo'q)
- **Responsive:** Mobile-first yondashuv
- **Browser Support:** Zamonaviy brauzerlar (Chrome, Firefox, Safari, Edge)

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** 320px - 767px

## 🎯 SEO Optimizatsiya

- Meta description va keywords
- Semantik HTML5 elementlar (article, header, nav, section)
- Alt teglari barcha rasmlar uchun
- Strukturali markup

## ♿ Accessibility

- Alt teglari barcha rasmlar uchun
- ARIA atributlari (aria-label, aria-required)
- Yaxshi kontrast nisbatlari
- Klaviatura navigatsiyasi (lightbox uchun)

## 🤖 Telegram Bot Integratsiyasi

Forma orqali yuborilgan xabarlar avtomatik ravishda Telegram botga yuboriladi.

### Sozlash (MUHIM!)

Forma orqali yuborilgan xabarlar avtomatik ravishda Telegram botga (@B1rno_bot) yuboriladi. Buning uchun quyidagi sozlamalarni to'ldirishingiz kerak:

1. **Bot Token olish (@B1rno_bot uchun):**
   - Telegram'da [@BotFather](https://t.me/BotFather) ga yozing
   - Agar bot yaratmagan bo'lsangiz: `/newbot` buyrug'ini yuboring
   - Agar @B1rno_bot mavjud bo'lsa: `/mybots` → botni tanlang → `API Token` ni ko'ring
   - Bot token ko'rinadi (masalan: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

2. **Chat ID olish (xabar qabul qiluvchi):**
   - Telegram'da [@userinfobot](https://t.me/userinfobot) ga yozing - sizga Chat ID ni yuboradi
   - Yoki @B1rno_bot ga xabar yuborib, keyin quyidagi linkdan chat ID ni toping:
     ```
     https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
     ```
     (Bu yerda `<BOT_TOKEN>` o'rniga o'z bot tokeningizni yozing)

3. **Kodda sozlash:**
   - `script.js` faylini oching
   - `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` o'zgaruvchilarini toping va o'z qiymatlaringizni kiriting:
   ```javascript
   const TELEGRAM_BOT_TOKEN = '123456789:ABCdefGHIjklMNOpqrsTUVwxyz';
   const TELEGRAM_CHAT_ID = '123456789';
   ```

⚠️ **Eslatma:** Bot token va Chat ID ni to'g'ri kiritmasangiz, xabar yuborilmaydi!

### Ishlash

Forma to'ldirilganda va yuborilganda:
- Barcha maydonlar tekshiriladi
- Agar hamma narsa to'g'ri bo'lsa, xabar Telegram botga yuboriladi
- Foydalanuvchiga muvaffaqiyat xabari ko'rsatiladi

## 📝 O'zgartirishlar

Saytni o'zingizga moslashtirish uchun:

1. **Ranglar:** `styles.css` faylida `:root` o'zgaruvchilarini o'zgartiring
2. **Kontent:** `index.html` faylida matnlarni o'zgartiring
3. **Rasmlar:** `index.html` faylida `src` atributlarini o'zgartiring
4. **Funksiyalar:** `script.js` faylida JavaScript kodini o'zgartiring
5. **Telegram Bot:** `script.js` faylida bot token va chat ID ni sozlang

## 📞 Aloqa

Savollar yoki takliflar bo'lsa, contact formasi orqali bog'laning.

## 📄 Litsenziya

Ushbu loyiha shaxsiy maqsadlar uchun yaratilgan. Kod bepul ishlatish mumkin.

---

**Yaratilgan:** 2024  
**Muallif:** IMONA AKHROROVNA



