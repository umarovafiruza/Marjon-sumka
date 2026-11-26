# PROJECT CONTEXT — Ayollar Sumka Do'koni (V1)

## 1. Loyiha Haqida Umumiy Ma'lumot
- **Loyiha turi:** Ayollar sumkalari uchun minimalist onlayn do‘kon (E-commerce V1).
- **Asosiy maqsad:** Mijozlarga estetik zavq beradigan, tez ishlaydigan va ortiqcha murakkabliklardan xoli bo‘lgan xarid tajribasini taqdim etish.
- **Foydalanuvchi darajasi (Developer):** Loyiha asoschisi dasturlashni endi o‘rganmoqda, shu sababli kod strukturasi tushunarli, toza va bosqichma-bosqich kengaytirishga qulay bo‘lishi kerak.

## 2. Foydalanuvchi Rollari (User Roles)
1. **Xaridor (Customer / User):**
   - Ro‘yxatdan o‘tish va parol kiritish talab qilinmaydi (Guest Checkout).
   - Mahsulotlarni ko‘radi, rangini tanlaydi, savatchaga qo‘shadi va telefon raqami orqali buyurtma qoldiradi.
2. **Administrator (Admin):**
   - Yopiq sahifa (`/admin`) orqali kiradi.
   - Yangi sumka qo‘shadi, mavjudlarini tahrirlaydi yoki o‘chiradi.
   - Kelib tushgan buyurtmalar ro‘yxatini ko‘radi va ularning holatini ("Yangi", "Bog‘lanildi", "Yetkazildi") o‘zgartiradi.

## 3. Sahifalar Strukturasi (Sitemap)
Loyiha V1 versiyasida atigi **3 ta asosiy sahifa**, **1 ta ochiladigan oyna** va **1 ta admin sahifasi** bo‘ladi:

1. **Bosh sahifa (`/` - Home):**
   - Minimalist Header (Logo, Katalog, Savatcha).
   - Hero Banner (Katta estetik rasm + qisqa sarlavha + "Kolleksiyani ko‘rish" tugmasi).
   - "Yangi kolleksiya" (New Arrivals) — eng sara 4–8 ta sumka.
   - Brend atmosferasi bloki (1 ta yirik badiiy rasm va brend haqida 2 qator falsafiy matn).
   - Minimalist Footer (Ijtimoiy tarmoqlar havolasi, aloqa raqami).
2. **Katalog (`/catalog` - Shop):**
   - Barcha sumkalar ro‘yxati.
   - Tepada ixcham filtrlar: Kategoriya (*Barchasi, Tote, Crossbody, Shoulder, Clutch*) va Rang bo‘yicha saralash.
3. **Mahsulot sahifasi (`/product/:id` - Product Detail):**
   - Chapda: Sumkaning yirik rasmlari galereyasi.
   - O‘ngda: Nomi, narxi, rang tanlash tugmalari, "Savatga qo‘shish" tugmasi.
   - Pastda: Ochilib-yopiladigan (Accordion) bo‘limlar — *O‘lchamlari*, *Material va parvarish*, *Yetkazib berish shartlari*.
4. **Savatcha va Buyurtma (Cart Drawer + Checkout Modal/Page):**
   - O‘ng chetdan ochiladigan savatcha oynasi (mahsulot sonini o‘zgartirish, o‘chirish, umumiy summa).
   - "Buyurtma berish" bosilganda 3 ta maydonli forma: *Ism*, *Telefon raqam*, *Manzil*.
   - *Eslatma:* V1 versiyasida onlayn to‘lov tizimlari (Click, Payme va h.k.) ulanmaydi.
5. **Admin Panel (`/admin`):**
   - Oddiy parol bilan himoyalangan kirish.
   - Tab 1: Buyurtmalar ro‘yxati (Mijoz ismi, telefoni, manzili, tanlagan sumkalari va status).
   - Tab 2: Mahsulotlar boshqaruvi (Yangi sumka qo‘shish formasi va mavjud mahsulotlar jadvali).

## 4. Ma'lumotlar Strukturasi (Data Schema - Namuna)
Har bir mahsulot (Sumka) quyidagi ma'lumotlarga ega bo‘ladi:
- `id`: Unikal raqam
- `name`: Sumka nomi (masalan: *"Luna Shoulder Bag"*)
- `price`: Narxi (masalan: `450000` so'm)
- `category`: Turi (`"Shoulder"`, `"Tote"`, `"Crossbody"`, `"Clutch"`)
- `colors`: Ranglar massivi (`[{ name: "Bej", hex: "#D8CBB8" }, { name: "Qora", hex: "#1C1B1A" }]`)
- `images`: Rasmlar ro‘yxati (asosiy va qo‘shimcha rakurslar)
- `dimensions`: O‘lchami (masalan: `"24 x 16 x 8 sm"`)
- `material`: Materiali (masalan: `"Yuqori sifatli eko-charm"`)
- `isNew`: Yangi kolleksiyami (`true` / `false`)

## 5. V1 Cheklovlari (Scope Out - Hozircha qo‘shilmaydigan narsalar)
- Onlayn to‘lov tizimlari (Payme, Click, Uzum).
- Mijozlar uchun shaxsiy kabinet va ro‘yxatdan o‘tish.
- Izohlar (Reviews) va yulduzchali baholash tizimi.
- Murakkab qidiruv tizimi va ko‘p bosqichli filtrlar.