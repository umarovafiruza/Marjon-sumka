# DESIGN CONTEXT — Ayollar Sumka Do'koni (Quiet Luxury & Minimalism)

## 1. Umumiy Dizayn Falsafasi
- **Uslub:** Quiet Luxury (Sokin hashamat) va Editorial Minimalism (Jurnal uslubidagi minimalizm).
- **Maqsad:** Foydalanuvchini ortiqcha elementlar bilan charchatmaslik, mahsulot (sumka) suratlarini birinchi planga chiqarish va brendga nisbatan yuqori ishonch hamda eksklyuzivlik hissini uyg‘otish.
- **Asosiy qoida:** "Kamroq element — ko‘proq havo (whitespace)". Har bir element sahifada nafas olishi kerak.

## 2. Ranglar Palitrasi (Color Palette)
Keskin `#FFFFFF` (oppoq) va `#000000` (qop-qora) ranglar o‘rniga ko‘zni charchatmaydigan, yumshoq va tabiiy tuslar ishlatiladi:

- **Asosiy fon (Primary Background):** `#FAF8F5` (Iliq sutrang / Alabaster)
- **Ikkilamchi fon / Kartochka foni (Secondary Surface):** `#F2EFE9` (Yumshoq qaymoqrang / Soft Beige)
- **Asosiy matn va tugmalar (Primary Ink / Accent):** `#1C1B1A` (Chuqur ko‘mirrang / Warm Charcoal)
- **Ikkilamchi matn (Secondary Text):** `#6E6A65` (To‘q kulrang-bej / Taupe Gray)
- **Nozik chiziqlar va chegaralar (Borders / Dividers):** `#E5E0D8` (Juda och qumrang)
- **Urg‘u / Holat ranglari (Status):**
  - Muvaffaqiyat (Success): `#3A5A40` (Sipo zaytun yashili)
  - Xatolik (Error): `#9E2A2B` (To‘q bordo)

## 3. Tipografika (Typography)
Zamonaviy jurnal uslubini yaratish uchun **Serif** (klassik, nafis) va **Sans-Serif** (zamonaviy, o‘qishli) shriftlar kontrasti ishlatiladi:

- **Sarlavhalar (Headings & Brand Name):** *Cormorant Garamond* yoki *Playfair Display* (Serif).
  - Katta sarlavhalar ingichka yoki o‘rta qalinlikda (`font-weight: 400` yoki `500`), harflar orasi biroz ochiq (`letter-spacing: -0.02em`).
- **Asosiy matn, narxlar va tugmalar (Body, UI & Prices):** *Plus Jakarta Sans* yoki *Inter* (Sans-Serif).
  - Tugma matnlari biroz kichik, lekin harflar orasi ochiq (`letter-spacing: 0.08em`, `uppercase` yoki toza `Sentence case`).

## 4. Komponentlar va UI Qoidalari
- **Tugmalar (Buttons):**
  - Yumaloqlik darajasi (`border-radius`): `0px` (to‘g‘ri burchakli, klassik) yoki maksimal `2px`.
  - Asosiy tugma: `#1C1B1A` fon, `#FAF8F5` matn. Hover bo‘lganda silliq `#33312F` ga o‘tadi.
  - Ikkilamchi tugma: Shaffof fon, `1px solid #1C1B1A` chegara.
- **Mahsulot kartochkasi (Product Card):**
  - Ramkasiz (borderless) dizayn.
  - Rasm nisbati (Aspect Ratio): `3:4` (vertikal format sumkalarni chiroyli ko‘rsatadi).
  - Kartochka ostida faqat 3 ta ma'lumot: Sumka nomi, Narxi va Rang tanlash dumaloqchalari (Color Swatches - `12px` diametr).
  - Kartochkada "Sotib olish" tugmasi bo‘lmaydi — mijoz rasmni bosib ichkariga kiradi (tozalikni saqlash uchun).
- **Navigatsiya (Header):**
  - Minimalist, maksimal 3–4 ta havola: `Bosh sahifa`, `Katalog`, va o‘ng burchakda `Savatcha (0)`.
  - Pastga skroll qilganda tepada xira shisha effektida (`backdrop-filter: blur(8px)`) qotib turadi.

## 5. Mikro-animatsiyalar va Interaktivlik
- **Rasm o‘zgarishi (Hover Image Swap):** Sichqoncha sumka ustiga borganda, asosiy rasm `0.5s ease` silliqlik bilan ikkinchi rasmga (masalan, sumkaning qo‘lda ushlangan holatiga) o‘zgaradi.
- **Sahifa elementlari (Scroll Reveal):** Sahifa pastga tushirilganda bloklar `20px` pastdan yuqoriga silliq suzib chiqadi.
- **Savatcha oynasi (Cart Drawer):** Alohida sahifa ochilmaydi, o‘ng tomondan `0.4s cubic-bezier(0.16, 1, 0.3, 1)` animatsiya bilan ochiladi va orqa fon biroz qorayadi.

## 6. Vizual Kontent (Rasmlar) Talablari
- Barcha mahsulot rasmlari bir xil yorug‘likda va neytral (`#F2EFE9` yoki och kulrang) fonda bo‘lishi shart.
- Har bir mahsulot uchun kamida 2 ta rasm: 1) Sumkaning o‘zi (oldingi ko‘rinish), 2) Model bilan yoki detal ko‘rinishi.