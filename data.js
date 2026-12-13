const menProducts = [
  // NIKE
  { id: 1, name: "Air Max 90", brand: "Nike", category: "Men", price: 130, image: "shoes/AIR+MAX+90.avif", desc: "Heritage style with visible Air cushioning." },
  { id: 2, name: "Air Force 1 '07", brand: "Nike", category: "Men", price: 115, image: "shoes/nike air force 1 '07.jfif", desc: "The iconic basketball original." },
  { id: 3, name: "Dunk Low", brand: "Nike", category: "Men", price: 110, image: "shoes/nike dunk low.webp", desc: "Classic hoops silhouette for the street." },
  // ADIDAS
  { id: 4, name: "Ultraboost Light", brand: "Adidas", category: "Men", price: 190, image: "shoes/adidas ultraboost light.webp", desc: "High-performance running with Boost tech." },
  { id: 5, name: "Stan Smith", brand: "Adidas", category: "Men", price: 100, image: "shoes/adidas stan smith.avif", desc: "Clean, minimalist tennis classic." },
  { id: 6, name: "Samba OG", brand: "Adidas", category: "Men", price: 100, image: "shoes/adidas samba og.webp", desc: "The terrace culture icon in leather." },
  // PUMA
  { id: 7, name: "Suede Classic", brand: "Puma", category: "Men", price: 75, image: "shoes/puma suede classic.avif", desc: "The 1968 legend in premium suede." },
  { id: 8, name: "RS-X Efekt", brand: "Puma", category: "Men", price: 110, image: "shoes/puma rs-x efekt.webp", desc: "Chunky, futuristic 'Running System' style." },
  { id: 9, name: "Palermo", brand: "Puma", category: "Men", price: 90, image: "shoes/puma palermo.avif", desc: "Retro DNA with a signature gum sole." },
  // NEW BALANCE
  { id: 10, name: "550", brand: "New Balance", category: "Men", price: 110, image: "shoes/new balance 550.avif", desc: "80s pro-ball tribute with a vintage feel." },
  { id: 11, name: "2002R", brand: "New Balance", category: "Men", price: 145, image: "shoes/new balance 2002R.jfif", desc: "Technical 'dad-shoe' with superior comfort." },
  { id: 12, name: "574 Core", brand: "New Balance", category: "Men", price: 85, image: "shoes/new balance 574 core.webp", desc: "The most 'New Balance' shoe ever made." },
  // REEBOK
  { id: 13, name: "Club C 85", brand: "Reebok", category: "Men", price: 85, image: "shoes/reebok club c 85.avif", desc: "Clean, court-side vintage aesthetic." },
  { id: 14, name: "Classic Leather", brand: "Reebok", category: "Men", price: 80, image: "shoes/reebok classic leather.webp", desc: "Timeless garment leather running style." },
  { id: 15, name: "Question Mid", brand: "Reebok", category: "Men", price: 160, image: "shoes/reebok question mid.webp", desc: "Allen Iverson’s bold basketball signature." },
  // CONVERSE
  { id: 16, name: "Chuck 70", brand: "Converse", category: "Men", price: 90, image: "shoes/converse chuck 70.jfif", desc: "Premium canvas icon." },
  { id: 17, name: "One Star Pro", brand: "Converse", category: "Men", price: 75, image: "shoes/converse one star pro.jpg", desc: "Skate-ready icon with a star logo." },
  { id: 18, name: "Jack Purcell", brand: "Converse", category: "Men", price: 65, image: "shoes/converse jack purcell.avif", desc: "Smile-toe classic." },
  // VANS
  { id: 19, name: "Old Skool", brand: "Vans", category: "Men", price: 70, image: "shoes/vans old skool.avif", desc: "Durable suede/canvas classic." },
  { id: 20, name: "Sk8-Hi", brand: "Vans", category: "Men", price: 80, image: "shoes/vans sk8-hi.jfif", desc: "High-top skate icon." },
  { id: 21, name: "Authentic", brand: "Vans", category: "Men", price: 60, image: "shoes/vans authentic.avif", desc: "The simple original deck shoe." }
];

const womenProducts = [
  // NIKE
  { id: 22, name: "Air Max 270", brand: "Nike", category: "Women", price: 160, image: "shoes/nike air max 270.png", desc: "Large Air unit for all-day comfort." },
  { id: 23, name: "AF1 Shadow", brand: "Nike", category: "Women", price: 130, image: "shoes/nike air force 1 shadow.avif", desc: "Layered details for a bold look." },
  { id: 24, name: "Blazer Low '77", brand: "Nike", category: "Women", price: 90, image: "shoes/nike blazer low'77.jfif", desc: "Vintage basketball style." },
  // ADIDAS
  { id: 25, name: "Gazelle", brand: "Adidas", category: "Women", price: 100, image: "shoes/adidas gazelle.jfif", desc: "Elegant suede silhouette." },
  { id: 26, name: "Forum Low", brand: "Adidas", category: "Women", price: 100, image: "shoes/adidas forum low.jfif", desc: "80s hoops energy with a strap." },
  { id: 27, name: "NMD_V3", brand: "Adidas", category: "Women", price: 170, image: "shoes/adidas nmd_v3.jfif", desc: "Modern technical runner." },
  // PUMA
  { id: 28, name: "Mayze", brand: "Puma", category: "Women", price: 90, image: "shoes/puma mayze.avif", desc: "Edgy platform look." },
  { id: 29, name: "Cali Dream", brand: "Puma", category: "Women", price: 85, image: "shoes/puma cali dream.jfif", desc: "West-coast vibes with a thick sole." },
  { id: 30, name: "Cruise Rider", brand: "Puma", category: "Women", price: 80, image: "shoes/puma cruise rider.jfif", desc: "Playful colors and dynamic shape." },
  // NEW BALANCE
  { id: 31, name: "530", brand: "New Balance", category: "Women", price: 100, image: "shoes/new balance 530.webp", desc: "Y2K running aesthetic." },
  { id: 32, name: "327", brand: "New Balance", category: "Women", price: 100, image: "shoes/new balance 327.jfif", desc: "70s heritage meets modern branding." },
  { id: 33, name: "9060", brand: "New Balance", category: "Women", price: 150, image: "shoes/new balance 9060.jfif", desc: "Chunky fashion-forward design." },
  // REEBOK
  { id: 34, name: "Club C Double", brand: "Reebok", category: "Women", price: 90, image: "shoes/reebok club c double.webp", desc: "The court shoe with a platform." },
  { id: 35, name: "Freestyle Hi", brand: "Reebok", category: "Women", price: 85, image: "shoes/reebok freestyle hi.webp", desc: "First fitness shoe for women." },
  { id: 36, name: "Classic Leather SP", brand: "Reebok", category: "Women", price: 90, image: "shoes/reebok classic leather SP.jfif", desc: "Modern lift on the traditional runner." },
  // CONVERSE
  { id: 37, name: "Move Platform", brand: "Converse", category: "Women", price: 80, image: "shoes/converse move platform.webp", desc: "Lightweight platform Chucks." },
  { id: 38, name: "Lugged 2.0", brand: "Converse", category: "Women", price: 85, image: "shoes/converse lugged 2.0.jpg", desc: "High-traction rugged look." },
  { id: 39, name: "Shoreline", brand: "Converse", category: "Women", price: 55, image: "shoes/converse shoreline.jpg", desc: "Slip-on Chucks." },
  // VANS
  { id: 40, name: "Old Skool Stackform", brand: "Vans", category: "Women", price: 85, image: "shoes/vans old skool platform.avif", desc: "Elevated platform." },
  { id: 41, name: "Mary Jane", brand: "Vans", category: "Women", price: 65, image: "shoes/vans mary jane.jfif", desc: "Skate heritage meets dressy." },
  { id: 42, name: "Checkerboard Slip-On", brand: "Vans", category: "Women", price: 60, image: "shoes/vans checkerboard slip-on.jfif", desc: "Effortless world-famous classic." }
];

const kidsProducts = [
  // NIKE
  { id: 43, name: "Air Max Excee (GS)", brand: "Nike", category: "Kids", price: 90, image: "shoes/nike air max excee GS.jpg", desc: "Modern Air Max with fun colors." },
  { id: 44, name: "Air Force 1 LE", brand: "Nike", category: "Kids", price: 80, image: "shoes/nike air force 1 LE.webp", desc: "Durable leather for playground play." },
  { id: 45, name: "Court Borough Low", brand: "Nike", category: "Kids", price: 65, image: "shoes/nike court borough low.webp", desc: "Classic basketball style." },
  // ADIDAS
  { id: 46, name: "Superstar", brand: "Adidas", category: "Kids", price: 70, image: "shoes/adidas superstar kids.webp", desc: "Shell-toe protection for kids." },
  { id: 47, name: "Stan Smith", brand: "Adidas", category: "Kids", price: 65, image: "shoes/adidas stan smith kids.webp", desc: "Sustainable tennis style." },
  { id: 48, name: "Samba", brand: "Adidas", category: "Kids", price: 65, image: "shoes/adidas samba kids.jpg", desc: "Sporty look for school." },
  // PUMA
  { id: 49, name: "Suede Lite", brand: "Puma", category: "Kids", price: 55, image: "shoes/puma suede lite.avif", desc: "Lightweight classic suede." },
  { id: 50, name: "RS-Z", brand: "Puma", category: "Kids", price: 70, image: "shoes/puma rs-z.avif", desc: "Street-style running design." },
  { id: 51, name: "Carina", brand: "Puma", category: "Kids", price: 50, image: "shoes/puma carina.avif", desc: "Tennis-inspired with platform." },
  // NEW BALANCE
  { id: 52, name: "574", brand: "New Balance", category: "Kids", price: 70, image: "shoes/new balance 574 kids.webp", desc: "Stable for growing feet." },
  { id: 53, name: "550", brand: "New Balance", category: "Kids", price: 80, image: "shoes/new balance 550 kids.jfif", desc: "Retro varsity look." },
  { id: 54, name: "990v6", brand: "New Balance", category: "Kids", price: 110, image: "shoes/new balance 990v6.avif", desc: "Premium comfort 'mini-me'." },
  // REEBOK
  { id: 55, name: "Club C", brand: "Reebok", category: "Kids", price: 55, image: "shoes/reebok club c kids.avif", desc: "Clean for uniform or play." },
  { id: 56, name: "Weebok Flex", brand: "Reebok", category: "Kids", price: 45, image: "shoes/reebok weebok flex.jfif", desc: "Designed for natural movement." },
  { id: 57, name: "Road Supreme", brand: "Reebok", category: "Kids", price: 50, image: "shoes/reebok road supreme.jfif", desc: "Durable for all-day running." },
  // CONVERSE
  { id: 58, name: "Chuck Taylor High", brand: "Converse", category: "Kids", price: 45, image: "shoes/converse chuck taylor high.jfif", desc: "Original high-top." },
  { id: 59, name: "2V Velcro", brand: "Converse", category: "Kids", price: 40, image: "shoes/converse 2v velcro.jfif", desc: "Easy-on straps." },
  { id: 60, name: "Dino-print Chucks", brand: "Converse", category: "Kids", price: 45, image: "shoes/converse dino chucks.avif", desc: "Fun patterns on canvas." },
  // VANS
  { id: 61, name: "Old Skool V", brand: "Vans", category: "Kids", price: 45, image: "shoes/vans old skool v.avif", desc: "Iconic style with Velcro." },
  { id: 62, name: "Sk8-Hi Zip", brand: "Vans", category: "Kids", price: 50, image: "shoes/vans sk8-hi zip.jfif", desc: "Hassle-free back zipper." },
  { id: 63, name: "Slip-On Glow", brand: "Vans", category: "Kids", price: 45, image: "shoes/vans slip on.avif", desc: "Glow in the dark fun." }
];

const products = [...menProducts, ...womenProducts, ...kidsProducts];
