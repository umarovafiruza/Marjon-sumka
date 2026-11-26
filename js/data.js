/**
 * QUIET LUXURY — MAHSULOTLAR MA'LUMOTI (INITIAL DATA)
 * Loyiha talabiga binoan 8 ta yuqori didli ayollar sumkasi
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
    material: "Silliq yuqori sifatli eko-charm, oltin tusli nozik fitinglar",
    description: "Nafis egri chiziqlar va sokin hashamat ifodasi. Kundalik uchrashuvlar va maxsus kechalar uchun ideal hamroh.",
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
    dimensions: "34 x 28 x 14 sm",
    material: "Donador tabiiy teksturali eko-charm, qulay ichki bo'lmalar",
    description: "Katta sig'im va mukammal geometrik shakl. 13 dyuymli noutbuk va barcha zaruriy buyumlar bemalol sig'adi.",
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
      "https://images.unsplash.com/photo-1566150902887-9679ec158ba6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "25 x 12 x 5 sm",
    material: "Ipakdek silliq sun'iy charm, magnitli xavfsiz qulf",
    description: "Kamtarin, ammo ko'zni qamashtiruvchi noziklik. Har qanday oqshom libosini mukammal to'ldiradi.",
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
    description: "Erkin va zamonaviy shahar qiyofasi. Shakli tana harakatlariga mos ravishda tabiiy egiladi.",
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
      "https://images.unsplash.com/photo-1614179689702-355944cf0918?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "36 x 30 x 12 sm",
    material: "Zich to'qilgan kanvas va eko-charm bezaklari",
    description: "Kuz va yoz mavsumlari uchun qulay, bardoshli va yengil shopper sumka.",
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
      "https://images.unsplash.com/photo-1598532213005-522619717088?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "20 x 14 x 6 sm",
    material: "Silliq charmdan ishlangan qopqoqli korpus, metall zanjirli tasma",
    description: "Klassik proporsiyalar va aristokratik ko'rinish. Bordo rangi har qanday obrazga chuqurlik baxsh etadi.",
    isNew: false
  },
  {
    id: 8,
    name: "Elysian Envelope Clutch",
    price: 360000,
    category: "Clutch",
    colors: [
      { name: "Zaytun yashil", hex: "#3A4035" },
      { name: "Bej", hex: "#D8CBB8" }
    ],
    images: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop"
    ],
    dimensions: "27 x 15 x 3 sm",
    material: "Mat yumshoq charm, ichki karta cho'ntagi bilan",
    description: "Konvert shaklidagi geometrik nafosat. Qo'lda ushlash uchun juda qulay.",
    isNew: false
  }
];
