/**
 * QUIET LUXURY — FAQAT SUMKALAR MA'LUMOTI (INITIAL DATA)
 * Loyihada faqatgina ayollar sumkalari: Shoulder, Tote, Crossbody, Clutch
 */

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Luna Shoulder Bag",
    price: 490000,
    category: "Shoulder",
    colors: [
      { name: "Bej", hex: "#D8CBB8" },
      { name: "Qora", hex: "#1C1B1A" },
      { name: "Sutrang", hex: "#EAE6DF" }
    ],
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "26 x 15 x 8 sm",
    material: "Silliq yuqori sifatli Italiya nappa charmi, 24k oltin tusli nozik fitinglar",
    description: "Nafis egri chiziqlar va sokin hashamat ifodasi. Kundalik uchrashuvlar va maxsus kechalar uchun ideal sumka.",
    isNew: true
  },
  {
    id: 2,
    name: "Aria Structured Tote",
    price: 620000,
    category: "Tote",
    colors: [
      { name: "To'q jigar", hex: "#4A3728" },
      { name: "Qora", hex: "#1C1B1A" },
      { name: "Karamel", hex: "#9E6D47" }
    ],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "35 x 28 x 14 sm",
    material: "Donador tabiiy teksturali buzoq charmi, metall taglik tirgaklari",
    description: "Katta sig'im va mukammal geometrik shakl. 13-14 dyuymli noutbuk, hujjatlar va barcha kerakli buyumlar bemalol sig'adi.",
    isNew: true
  },
  {
    id: 3,
    name: "Serena Crossbody",
    price: 440000,
    category: "Crossbody",
    colors: [
      { name: "Qumrang", hex: "#C7B8A1" },
      { name: "Zaytun", hex: "#4E5340" },
      { name: "Qora", hex: "#1C1B1A" }
    ],
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "22 x 16 x 7 sm",
    material: "Yumshoq mat eko-charm, sozlanuvchi yelkama tasma",
    description: "Yengillik va erkinlik bag'ishlovchi minimalist model. Qo'llaringiz doimo bo'sh, uslubingiz esa benuqson.",
    isNew: true
  },
  {
    id: 4,
    name: "Capri Evening Clutch",
    price: 380000,
    category: "Clutch",
    colors: [
      { name: "Qora", hex: "#1C1B1A" },
      { name: "Muzdek kumush", hex: "#C0C5C1" },
      { name: "Shampan", hex: "#E7D8C9" }
    ],
    images: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "25 x 12 x 5 sm",
    material: "Ipakdek silliq sun'iy charm, magnitli xavfsiz qulf",
    description: "Kamtarin, ammo ko'zni qamashtiruvchi noziklik. Har qanday oqshom uchrashuvlari va tantanalarni mukammal to'ldiradi.",
    isNew: true
  },
  {
    id: 5,
    name: "Sienna Slouchy Hobo",
    price: 540000,
    category: "Shoulder",
    colors: [
      { name: "Taupe bej", hex: "#8E8276" },
      { name: "Qora", hex: "#1C1B1A" }
    ],
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "30 x 24 x 10 sm",
    material: "Ultra-yumshoq mayin eko-charm, keng yelka kamari",
    description: "Erkin va zamonaviy shahar qiyofasi. Shakli tana harakatlariga mos ravishda tabiiy egiladi va qulaylik baxsh etadi.",
    isNew: false
  },
  {
    id: 6,
    name: "Aura Everyday Shopper",
    price: 580000,
    category: "Tote",
    colors: [
      { name: "Sutli qahva", hex: "#A89988" },
      { name: "Krem", hex: "#EDE7DC" }
    ],
    images: [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "36 x 30 x 12 sm",
    material: "Zich to'qilgan kanvas va eko-charm bezaklari",
    description: "Barcha fasllar uchun qulay, bardoshli va yengil shopper sumka. Katta ichki bo'lmalar va mustahkam tutqichlar.",
    isNew: false
  },
  {
    id: 7,
    name: "Vesper Flap Bag",
    price: 470000,
    category: "Crossbody",
    colors: [
      { name: "Bordo", hex: "#5C1D24" },
      { name: "Qora", hex: "#1C1B1A" },
      { name: "Fil suyagi", hex: "#F3EDE2" }
    ],
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "21 x 15 x 6 sm",
    material: "Silliq charmdan ishlangan qopqoqli korpus, metall zanjirli tasma",
    description: "Klassik proporsiyalar va aristokratik ko'rinish. Elegant fitinglar va mustahkam yelkama zanjirli qulf.",
    isNew: false
  },
  {
    id: 8,
    name: "Cleo Minimalist Baguette",
    price: 460000,
    category: "Shoulder",
    colors: [
      { name: "Muzdek oq", hex: "#F5F5F7" },
      { name: "Klassik qora", hex: "#1C1B1A" },
      { name: "Shokolad", hex: "#3B2219" }
    ],
    images: [
      "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "24 x 13 x 6 sm",
    material: "Silliq sayqallangan charm, yengil kavisli korpus, fermuarli xavfsiz bo'lma",
    description: "Yelka ostida nihoyatda qulay o'tiruvchi minimalist sumka. O'ziga xos arxitekturaviy nafislik ifodasi.",
    isNew: false
  }
];
