/**
 * QUIET LUXURY — FAQAT SUMKALAR MA'LUMOTI (INITIAL DATA)
 * Loyihada faqatgina ayollar sumkalari: Shoulder, Tote, Crossbody, Clutch
 * Jami: 28 ta haqiqiy sumka mahsuloti
 */

const INITIAL_PRODUCTS = [
  {
    "id": 1,
    "name": "Luna Shoulder Bag",
    "price": 490000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Bej",
        "hex": "#D8CBB8"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Sutrang",
        "hex": "#EAE6DF"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "26 x 15 x 8 sm",
    "material": "Silliq yuqori sifatli Italiya nappa charmi, 24k oltin tusli nozik fitinglar",
    "description": "Nafis egri chiziqlar va sokin hashamat ifodasi. Kundalik uchrashuvlar va maxsus kechalar uchun ideal sumka.",
    "isNew": true
  },
  {
    "id": 2,
    "name": "Aria Structured Tote",
    "price": 620000,
    "category": "Tote",
    "colors": [
      {
        "name": "To'q jigar",
        "hex": "#4A3728"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Karamel",
        "hex": "#9E6D47"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "35 x 28 x 14 sm",
    "material": "Donador tabiiy teksturali buzoq charmi, metall taglik tirgaklari",
    "description": "Katta sig'im va mukammal geometrik shakl. 13-14 dyuymli noutbuk, hujjatlar va barcha kerakli buyumlar bemalol sig'adi.",
    "isNew": true
  },
  {
    "id": 3,
    "name": "Serena Crossbody",
    "price": 440000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Qumrang",
        "hex": "#C7B8A1"
      },
      {
        "name": "Zaytun",
        "hex": "#4E5340"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "22 x 16 x 7 sm",
    "material": "Yumshoq mat eko-charm, sozlanuvchi yelkama tasma",
    "description": "Yengillik va erkinlik bag'ishlovchi minimalist model. Qo'llaringiz doimo bo'sh, uslubingiz esa benuqson.",
    "isNew": true
  },
  {
    "id": 4,
    "name": "Capri Evening Clutch",
    "price": 380000,
    "category": "Clutch",
    "colors": [
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Muzdek kumush",
        "hex": "#C0C5C1"
      },
      {
        "name": "Shampan",
        "hex": "#E7D8C9"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "25 x 12 x 5 sm",
    "material": "Ipakdek silliq sun'iy charm, magnitli xavfsiz qulf",
    "description": "Kamtarin, ammo ko'zni qamashtiruvchi noziklik. Har qanday oqshom uchrashuvlari va tantanalarni mukammal to'ldiradi.",
    "isNew": true
  },
  {
    "id": 5,
    "name": "Sienna Slouchy Hobo",
    "price": 540000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Taupe bej",
        "hex": "#8E8276"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "30 x 24 x 10 sm",
    "material": "Ultra-yumshoq mayin eko-charm, keng yelka kamari",
    "description": "Erkin va zamonaviy shahar qiyofasi. Shakli tana harakatlariga mos ravishda tabiiy egiladi va qulaylik baxsh etadi.",
    "isNew": false
  },
  {
    "id": 6,
    "name": "Aura Everyday Shopper",
    "price": 580000,
    "category": "Tote",
    "colors": [
      {
        "name": "Sutli qahva",
        "hex": "#A89988"
      },
      {
        "name": "Krem",
        "hex": "#EDE7DC"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "36 x 30 x 12 sm",
    "material": "Zich to'qilgan kanvas va eko-charm bezaklari",
    "description": "Barcha fasllar uchun qulay, bardoshli va yengil shopper sumka. Katta ichki bo'lmalar va mustahkam tutqichlar.",
    "isNew": false
  },
  {
    "id": 7,
    "name": "Vesper Flap Bag",
    "price": 470000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Bordo",
        "hex": "#5C1D24"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Fil suyagi",
        "hex": "#F3EDE2"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "21 x 15 x 6 sm",
    "material": "Silliq charmdan ishlangan qopqoqli korpus, metall zanjirli tasma",
    "description": "Klassik proporsiyalar va aristokratik ko'rinish. Elegant fitinglar va mustahkam yelkama zanjirli qulf.",
    "isNew": false
  },
  {
    "id": 8,
    "name": "Cleo Minimalist Baguette",
    "price": 460000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Muzdek oq",
        "hex": "#F5F5F7"
      },
      {
        "name": "Klassik qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Shokolad",
        "hex": "#3B2219"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "24 x 13 x 6 sm",
    "material": "Silliq sayqallangan charm, yengil kavisli korpus, fermuarli xavfsiz bo'lma",
    "description": "Yelka ostida nihoyatda qulay o'tiruvchi minimalist sumka. O'ziga xos arxitekturaviy nafislik ifodasi.",
    "isNew": false
  },
  {
    "id": 9,
    "name": "Milano Croco Shoulder Bag",
    "price": 520000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Shokolad",
        "hex": "#3B2219"
      },
      {
        "name": "Klassik qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Krem",
        "hex": "#EDE7DC"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1596552639068-99bd471b579c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "28 x 16 x 7 sm",
    "material": "Timsoprix teksturali nafis eko-charm, metall magnit qulf",
    "description": "Klassik Italiya uslubidagi qat'iy va hashamatli yelka sumkasi. Ish uchrashuvlari va tantanalarga mos.",
    "isNew": true
  },
  {
    "id": 10,
    "name": "Palermo Leather Crossbody",
    "price": 460000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Karamel",
        "hex": "#9E6D47"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Zaytun",
        "hex": "#4E5340"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "23 x 17 x 8 sm",
    "material": "Sayqallangan yumshoq tabiiy buzoq charmi, sozlanuvchi yelkama tasma",
    "description": "Erkin harakat va ixcham hajm. Telefon, hamyon va kosmetika uchun qulay bo'lmalar.",
    "isNew": true
  },
  {
    "id": 11,
    "name": "Verona Structured Tote",
    "price": 680000,
    "category": "Tote",
    "colors": [
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "To'q jigar",
        "hex": "#4A3728"
      },
      {
        "name": "Fil suyagi",
        "hex": "#F3EDE2"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1487611739259-6ccdf9a9daf3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "37 x 29 x 14 sm",
    "material": "Qalin mustahkam charm, metall oyoqchalar va fermuarli xavfsiz bo'lma",
    "description": "Zamonaviy ishbilarmon ayollar uchun keng va mustahkam tote. Hujjatlar va 14 dyuymli noutbuk uchun ideal.",
    "isNew": true
  },
  {
    "id": 12,
    "name": "Sora Pleated Clutch",
    "price": 390000,
    "category": "Clutch",
    "colors": [
      {
        "name": "Osmon ko'k",
        "hex": "#5B7C99"
      },
      {
        "name": "Muzdek kumush",
        "hex": "#C0C5C1"
      },
      {
        "name": "Klassik qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1761646238210-47bd7d592876?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "24 x 14 x 6 sm",
    "material": "Plisse naqshli mayin mat eko-charm, metall nozik zanjirli tasma",
    "description": "Yumshoq taxlangan qopqoq va yengil dizayn. Oqshom liboslariga betakror joziba baxsh etadi.",
    "isNew": true
  },
  {
    "id": 13,
    "name": "Belis Quilted Shoulder Bag",
    "price": 560000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Klassik qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Bordo",
        "hex": "#5C1D24"
      },
      {
        "name": "Krem",
        "hex": "#EDE7DC"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1773777145747-b5b7356f4e81?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590739225287-bd31519780c3?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "27 x 17 x 8 sm",
    "material": "Romb shaklida qavilgan nappa charmi, 24k oltin tusli burama qulf",
    "description": "Abadiy fransuz modasi ifodasi. Hashamatli qavilgan sirt va og'ir zanjirli yelka kamari.",
    "isNew": true
  },
  {
    "id": 14,
    "name": "Stella Saddle Crossbody",
    "price": 480000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Karamel jigar",
        "hex": "#9E6D47"
      },
      {
        "name": "To'q yashil",
        "hex": "#2E473B"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1548175604-bc2d52e2271f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "21 x 18 x 7 sm",
    "material": "Yarimoy shaklidagi qattiq karkasli donador charm, magnit klapan",
    "description": "Egar shaklidagi nafis kavisli korpus. Kundalik shahar hayoti uchun qulay va ixcham tanlov.",
    "isNew": false
  },
  {
    "id": 15,
    "name": "Luxe Ivory Satchel",
    "price": 590000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Fil suyagi",
        "hex": "#F3EDE2"
      },
      {
        "name": "Sutrang",
        "hex": "#EAE6DF"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1774259479601-69a44c70bed1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604176424472-17cd740f74e9?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "29 x 20 x 10 sm",
    "material": "Silliq sayqallangan oq eko-charm, kumush tusli metall qulf",
    "description": "Qat'iy geometriya va aristokratik oq rang. Qo'lda yoki yelkada ko'tarish uchun qo'shaloq tutqich.",
    "isNew": false
  },
  {
    "id": 16,
    "name": "Monaco Canvas & Leather Tote",
    "price": 510000,
    "category": "Tote",
    "colors": [
      {
        "name": "Bej / Jigar",
        "hex": "#D8CBB8"
      },
      {
        "name": "Qora / Oq",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1787074656306-67d69f3d8576?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "38 x 32 x 15 sm",
    "material": "Yuqori zichlikdagi kanvas matosi va tabiiy jigar charm hoshiyalar",
    "description": "Kurort va shahar dam olish kunlari uchun ideal yengil va keng shopper tote sumka.",
    "isNew": false
  },
  {
    "id": 17,
    "name": "Roma Minimalist Hobo",
    "price": 490000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Klassik qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Sutli qahva",
        "hex": "#A89988"
      },
      {
        "name": "Karamel",
        "hex": "#9E6D47"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1569484221992-2a453658fff3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "31 x 25 x 9 sm",
    "material": "Tushuvchan mayin Italiya charmi, keng qulay yelka kamari",
    "description": "Zamonaviy minimalist siluet. Qo'ltiq ostida qulay o'tiradi va tanaga tabiiy moslashadi.",
    "isNew": false
  },
  {
    "id": 18,
    "name": "Diva Velvet Evening Clutch",
    "price": 410000,
    "category": "Clutch",
    "colors": [
      {
        "name": "Qora baxmal",
        "hex": "#1C1B1A"
      },
      {
        "name": "Zumrad yashil",
        "hex": "#1D3B2E"
      },
      {
        "name": "Shampan",
        "hex": "#E7D8C9"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1762610685343-c3b059026121?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "22 x 13 x 5 sm",
    "material": "Hashamatli qora teksturali korpus, marvarid va kumush detallar",
    "description": "Teatr, to'y va gala kechalar uchun ko'zni qamashtiruvchi nozik oqshom sumkachasi.",
    "isNew": false
  },
  {
    "id": 19,
    "name": "Venezia Bucket Bag",
    "price": 470000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Taupe bej",
        "hex": "#8E8276"
      },
      {
        "name": "Bordo",
        "hex": "#5C1D24"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1511405946472-a37e3b5ccd47?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "22 x 24 x 14 sm",
    "material": "Silindrsimon qattiq charm asos, tortma bog'ichli ichki bo'lma",
    "description": "Boho-shik va shahar uslubi uyg'unligi. Sig'imli bo'shliq va mustahkam yelkama kamar.",
    "isNew": false
  },
  {
    "id": 20,
    "name": "Flora Soft Leather Tote",
    "price": 630000,
    "category": "Tote",
    "colors": [
      {
        "name": "Karamel",
        "hex": "#9E6D47"
      },
      {
        "name": "To'q kulrang",
        "hex": "#4A4A4A"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1691480250099-a63081ecfcb8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "36 x 31 x 13 sm",
    "material": "Mayin teksturali tabiiy charm, qo'shaloq mustahkamlangan tutqichlar",
    "description": "Katta hajm va nafislik. Kundalik garderobning asosiy va almashtirib bo'lmas aksessuari.",
    "isNew": false
  },
  {
    "id": 21,
    "name": "Camilla Flap Shoulder Bag",
    "price": 530000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Fil suyagi",
        "hex": "#F3EDE2"
      },
      {
        "name": "Qumrang",
        "hex": "#C7B8A1"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1590739225287-bd31519780c3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "26 x 16 x 7 sm",
    "material": "Silliq sayqallangan charm qopqoq, yaltiroq metall fitinglar",
    "description": "Har doim urfda bo'luvchi qopqoqli klassik siluet. Kunduzgi va kechki liboslar bilan uyg'unlashadi.",
    "isNew": false
  },
  {
    "id": 22,
    "name": "Porto Petite Crossbody",
    "price": 430000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Pista yashil",
        "hex": "#7A8B7B"
      },
      {
        "name": "Krem",
        "hex": "#EDE7DC"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1524672353063-4f66ee1f385e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "20 x 15 x 6 sm",
    "material": "Ixcham mat eko-charm, metall qisqichli ingichka tasma",
    "description": "Kichik, qulay va yengil. Sayrlar va shahar bo'ylab yugur-yugurlarda eng yaxshi yo'ldosh.",
    "isNew": false
  },
  {
    "id": 23,
    "name": "Milady Envelope Clutch",
    "price": 370000,
    "category": "Clutch",
    "colors": [
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Shampan",
        "hex": "#E7D8C9"
      },
      {
        "name": "Bordo",
        "hex": "#5C1D24"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "26 x 14 x 4 sm",
    "material": "Konvert shaklidagi silliq eko-charm, yashirin magnit qulf",
    "description": "Geometrik nafosat va qat'iy chiziqlar. Rasmiy marosimlar va restoranlar uchun ayni muddao.",
    "isNew": false
  },
  {
    "id": 24,
    "name": "Kensington Classic Shopper",
    "price": 650000,
    "category": "Tote",
    "colors": [
      {
        "name": "To'q shokolad",
        "hex": "#3B2219"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Bej",
        "hex": "#D8CBB8"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1760624089496-01ae68a92d58?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "39 x 30 x 14 sm",
    "material": "Haqiqiy vintage charm teksturasi, ko'p bo'lmali ichki astar",
    "description": "O'zining ko'p qirraliligi bilan ajralib turuvchi hashamatli shopper sumka. Uzoq yillar xizmat qiladi.",
    "isNew": false
  },
  {
    "id": 25,
    "name": "Biarritz Tweed & Leather Bag",
    "price": 570000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Qora va Oq tvid",
        "hex": "#2C2B2A"
      },
      {
        "name": "Krem",
        "hex": "#EDE7DC"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1774389489708-dd5df89c9f94?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1773777145747-b5b7356f4e81?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "28 x 18 x 8 sm",
    "material": "Fransuz tvidi va qora silliq charm bezaklar, metall tilla zanjir",
    "description": "Kuz-qish mavsumining eng nafis xiti. Tvid matosi va charmning boy kombinatsiyasi.",
    "isNew": false
  },
  {
    "id": 26,
    "name": "Sienna Mini Sling Bag",
    "price": 450000,
    "category": "Crossbody",
    "colors": [
      {
        "name": "Karamel",
        "hex": "#9E6D47"
      },
      {
        "name": "To'q jigar",
        "hex": "#4A3728"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "22 x 16 x 6 sm",
    "material": "Tabiiy moylangan charm, bronza tusli metall furnitura",
    "description": "Krossbodi uslubidagi ixcham sling sumkasi. Qulaylik va uslubni qadrlaydigan xonimlar uchun.",
    "isNew": false
  },
  {
    "id": 27,
    "name": "Sorrento Structured Handbag",
    "price": 610000,
    "category": "Shoulder",
    "colors": [
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Sutrang",
        "hex": "#EAE6DF"
      },
      {
        "name": "Karamel",
        "hex": "#9E6D47"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1546241183-0ed3f8a4a824?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596552639068-99bd471b579c?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "30 x 22 x 11 sm",
    "material": "Qattiq karkasli donador Italiya charmi, burama nozik klapan",
    "description": "Qirollik uslubidagi qat'iy va vazmin geometriya. O'z egasining yuksak didini namoyon etadi.",
    "isNew": false
  },
  {
    "id": 28,
    "name": "Amalfi Pleated Pouch",
    "price": 420000,
    "category": "Clutch",
    "colors": [
      {
        "name": "Sutli bej",
        "hex": "#D8CBB8"
      },
      {
        "name": "Qora",
        "hex": "#1C1B1A"
      },
      {
        "name": "Krem",
        "hex": "#EDE7DC"
      }
    ],
    "images": [
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop"
    ],
    "dimensions": "27 x 15 x 8 sm",
    "material": "Bulutdek yumshoq taxlangan nappa eko-charmi, magnit ramkali qulf",
    "description": "Zamonaviy yumshoq 'bulut' klatch. Qo'ltiq ostida yoki qo'lda olib yurish nihoyatda yoqimli.",
    "isNew": false
  }
];
