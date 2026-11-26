# MARJON — Ayollar Sumkalar Do'koni (Quiet Luxury & Editorial Minimalism)

Nafis va zamonaviy ayollar sumkalari onlayn do'koni. Loyiha *Quiet Luxury* va *Editorial Minimalism* dizayn falsafasi asosida yaratilgan.

---

## ✨ Asosiy Xususiyatlar
- **Editorial Dizayn**: Iliq sutrang fon (`#FAF8F5`), Cormorant Garamond serif sarlavhalari va 3:4 nisbatli minimalistik mahsulot kartochkalari.
- **Mikro-animatsiyalar**: 60 FPS silliq Hover Zoom (`scale(1.06)`, `cubic-bezier(0.22, 1, 0.36, 1)`).
- **Katalog & Filtrlash**: Toifalar (Shoulder, Tote, Crossbody, Clutch), ranglar va narxlar bo'yicha dinamik filtrlash.
- **Interaktiv Savatcha (Cart Drawer)**: Mahsulotlarni savatga qo'shish, sonini o'zgartirish, avtomatik narx hisoblash.
- **Telegram Bot Integratsiyasi**: Mijoz buyurtma berishi bilanoq barcha ma'lumotlar avtomatik tarzda do'kon egasining Telegram botiga tushadi.
- **Admin Panel**: Yangi buyurtmalarni ko'rish, holatini o'zgartirish (*Yangi*, *Bog'lanildi*, *Yetkazildi*) va yangi sumkalar qo'shish/o'chirish (PIN: `1234`).
- **100% Mobil Moslashuv**: Telefonlar va planshetlar uchun to'liq moslashtirilgan responsive dizayn.

---

## 🚀 Ishga Tushirish
Loyiha sof HTML, CSS va Vanilla JavaScript texnologiyalarida yaratilgan bo'lib, qo'shimcha o'rnatishlarni talab qilmaydi:

```bash
# Python orqali lokal serverni ishga tushirish:
python -m http.server 8000
```
Brauzerda oching: `http://localhost:8000`

---

## 📁 Loyiha Tuzilishi
```
├── index.html              # Bosh sahifa (Hero banner, New Arrivals, Brand Philosophy)
├── catalog.html            # Mahsulotlar katalogi va filtrlar
├── product.html            # Mahsulot sahifasi (galereya, ranglar, tavsif)
├── admin.html              # Boshqaruv paneli (Buyurtmalar va mahsulotlar CRUD)
├── css/
│   ├── variables.css       # Ranglar, shriftlar va o'lchamlar
│   ├── base.css            # Asosiy reset va tipografika
│   ├── components.css      # Tugmalar, kartochkalar, savat, modallar
│   └── pages.css           # Sahifalar va mobil moslashuv
└── js/
    ├── data.js             # Dastlabki sumkalar ma'lumotlari
    ├── storage.js          # LocalStorage menejeri
    ├── cart.js             # Savatcha va Telegram bot integratsiyasi
    ├── catalog.js          # Katalog saralash va filtrlash
    ├── product.js          # Mahsulot tafsilotlari
    ├── admin.js            # Admin boshqaruvi
    └── main.js             # Umumiy yordamchi funksiyalar va bildirishnomalar
```

---

## 👩‍💻 Muallif
MARJON Atelier
