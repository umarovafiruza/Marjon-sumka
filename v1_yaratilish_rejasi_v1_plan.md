# V1 PLAN — Loyihani Bosqichma-Bosqich Yaratish Rejasi

Ushbu reja dasturlashni o‘rganayotgan muallif uchun maxsus tuzilgan bo‘lib, **avval ko‘rinish (UI/Dizayn), keyin mantiq (Interaktivlik), oxirida esa ma'lumotlar bazasi va Admin panel** tamoyiliga asoslanadi.

---

### 1-BOSQICH: Poydevor va Dizayn Tizimi (UI Foundation)
**Maqsad:** `DESIGN_CONTEXT.md` asosida loyihaning vizual qoidalarini kodga tushirish.
- [ ] Loyiha papkasini yaratish va asosiy fayllarni tashkil etish.
- [ ] Google Fonts orqali tanlangan shriftlarni (*Cormorant Garamond* va *Plus Jakarta Sans*) ulash.
- [ ] Ranglar palitrasi (`#FAF8F5`, `#1C1B1A`, `#F2EFE9` va h.k.) va shrift o‘lchamlarini CSS o‘zgaruvchilar (variables) sifatida belgilash.
- [ ] Asosiy qayta ishlatiluvchi komponentlarni yasash: Tugmalar (Button), Header (Navbar) va Footer.

### 2-BOSQICH: Bosh Sahifa va Mahsulot Kartochkasi (Home Page)
**Maqsad:** Saytning "yuzi"ni yaratish va "Quiet Luxury" atmosferasini berish.
- [ ] Katta **Hero Banner** qismini yasash (rasm, serif sarlavha va harakatga undovchi tugma).
- [ ] **Mahsulot kartochkasi (Product Card)** komponentini yaratish: `3:4` rasm nisbati, hover bo‘lganda rasm almashishi va rang dumaloqchalari.
- [ ] Vaqtinchalik test ma'lumotlar (mock data — 6–8 ta sumka) yaratish va "Yangi kolleksiya" bo‘limini to‘ldirish.
- [ ] Brend atmosferasini beruvchi qo‘shimcha estetik blokni qo‘shish.

### 3-BOSQICH: Katalog va Mahsulot Sahifasi (Catalog & Detail)
**Maqsad:** Mijozga barcha sumkalarni ko‘rish va bitta sumkani yaqindan o‘rganish imkonini berish.
- [ ] **Katalog sahifasini** yasash va tepasiga kategoriya (*Barchasi, Tote, Shoulder, Crossbody*) bo‘yicha tezkor filtrlash mantiqini ulash.
- [ ] **Mahsulotning alohida sahifasini** yasash: rasmlar galereyasi, rang tanlash tugmalari, narx va "Savatga qo‘shish" tugmasi.
- [ ] Sumka o‘lchami va materiali haqidagi ochilib-yopiladigan **Accordion** menyularni qo‘shish.

### 4-BOSQICH: Savatcha va Buyurtma Berish (Cart & Checkout)
**Maqsad:** Xarid jarayonini oxiriga yetkazish (to‘lovsiz, faqat buyurtma qoldirish).
- [ ] O‘ng tomondan silliq ochiladigan **Cart Drawer (Savatcha oynasi)** ni yasash.
- [ ] Savatchaga mahsulot qo‘shish, sonini ko‘paytirish/kamaytirish, o‘chirish va jami summani avtomatik hisoblash mantiqini yozish (sahifa yangilanganda savatcha o‘chib ketmasligi uchun `localStorage` dan foydalanish).
- [ ] **Checkout formasi** (Ism, Telefon, Manzil) va buyurtma tasdiqlangandan keyin chiqadigan chiroyli "Rahmat" oynasini yasash.

### 5-BOSQICH: Admin Panel va Real Ma'lumotlar (Backend & Admin)
**Maqsad:** Saytni haqiqiy ishlaydigan do‘konga aylantirish.
- [ ] Oddiy ma'lumotlar bazasi (masalan, Firebase, Supabase yoki yengil backend) ulash.
- [ ] `/admin` sahifasini yasash va parol bilan himoyalash.
- [ ] Admin panelda yangi sumka qo‘shish (rasm yuklash, nom, narx, rang kiritish) funksiyasini ishga tushirish.
- [ ] Mijozlar qoldirgan buyurtmalarni Admin panelda ko‘rish va statusini o‘zgartirish imkoniyatini yaratish (ixtiyoriy: buyurtma tushganda Telegram botga xabar yuborishni ulash).

### 6-BOSQICH: Sayqallash va Mobil Moslashuv (Polish & Responsive)
**Maqsad:** Saytni mukammal holatga keltirish.
- [ ] Barcha sahifalarning telefon (iPhone/Android) va planshet ekranlarida ideal ko‘rinishini tekshirish.
- [ ] Mikro-animatsiyalarni (silliq o‘tishlar, hover effektlar) noziklashtirish.
- [ ] Haqiqiy, yuqori sifatli sumka rasmlarini joylashtirish va loyihani internetga (Vercel yoki Netlify) joylash.