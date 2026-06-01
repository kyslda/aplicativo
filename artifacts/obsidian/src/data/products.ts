import { Product } from '../types';

export const products: Product[] = [
  // Women's Clothing (10)
  {
    id: 'w-001',
    name: 'Obsidian Velvet Slip Dress',
    price: 349.90,
    category: 'women',
    subcategory: 'dresses',
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
      'https://images.unsplash.com/photo-1515347619252-8bf1625a6914?w=800&q=80'
    ],
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Midnight', hex: '#111111' }
    ],
    rating: 4.8,
    reviews: 124,
    badge: 'trending',
    description: 'A timeless slip dress crafted from premium crushed velvet. Features a daring side slit and delicate camisole straps.',
    inStock: true
  },
  {
    id: 'w-002',
    name: 'Structured Asymmetric Top',
    price: 189.90,
    originalPrice: 249.90,
    category: 'women',
    subcategory: 'tops',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.5,
    reviews: 89,
    badge: 'sale',
    description: 'Architectural minimalism at its finest. This top features strong geometric lines and an asymmetrical hem.',
    inStock: true
  },
  {
    id: 'w-003',
    name: 'Wide-Leg Tailored Trousers',
    price: 279.90,
    category: 'women',
    subcategory: 'pants',
    image: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=800&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80'
    ],
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Charcoal', hex: '#222222' },
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.9,
    reviews: 210,
    description: 'Effortlessly flowing trousers with sharp front pleats and a high-rise waist.',
    inStock: true
  },
  {
    id: 'w-004',
    name: 'Oversized Wool Coat',
    price: 899.90,
    category: 'women',
    subcategory: 'jackets',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Grey', hex: '#808080' }
    ],
    rating: 5.0,
    reviews: 65,
    badge: 'new',
    description: 'A heavy virgin wool blend coat with exaggerated proportions and dropped shoulders.',
    inStock: true
  },
  {
    id: 'w-005',
    name: 'Sheer Silk Blouse',
    price: 229.90,
    category: 'women',
    subcategory: 'tops',
    image: 'https://images.unsplash.com/photo-1434389670869-c8c0305b0d0c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1434389670869-c8c0305b0d0c?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.3,
    reviews: 42,
    description: 'Translucent 100% silk georgette blouse with an elongated collar that can be tied or left loose.',
    inStock: true
  },
  {
    id: 'w-006',
    name: 'Leather Midi Skirt',
    price: 459.90,
    originalPrice: 599.90,
    category: 'women',
    subcategory: 'pants',
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&q=80'
    ],
    sizes: ['36', '38', '40'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.7,
    reviews: 88,
    badge: 'sale',
    description: 'Supple vegan leather skirt falling to the mid-calf with a back slit for movement.',
    inStock: true
  },
  {
    id: 'w-007',
    name: 'Ribbed Knit Midi Dress',
    price: 259.90,
    category: 'women',
    subcategory: 'dresses',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G'],
    colors: [
      { name: 'Charcoal', hex: '#333333' },
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.6,
    reviews: 156,
    description: 'A figure-hugging ribbed dress with long sleeves and a mock neck.',
    inStock: true
  },
  {
    id: 'w-008',
    name: 'Cropped Puffer Jacket',
    price: 549.90,
    category: 'women',
    subcategory: 'jackets',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'
    ],
    sizes: ['P', 'M'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Silver', hex: '#C0C0C0' }
    ],
    rating: 4.4,
    reviews: 72,
    badge: 'limited',
    description: 'Extreme volume in a cropped silhouette. Filled with premium down alternative.',
    inStock: false
  },
  {
    id: 'w-009',
    name: 'Draped Satin Halter',
    price: 199.90,
    category: 'women',
    subcategory: 'tops',
    image: 'https://images.unsplash.com/photo-1502716115624-b565e4e32f5e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1502716115624-b565e4e32f5e?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    rating: 4.2,
    reviews: 35,
    description: 'Heavy silk satin that drapes fluidly across the torso with an open back.',
    inStock: true
  },
  {
    id: 'w-010',
    name: 'Cargo Parachute Pants',
    price: 319.90,
    originalPrice: 399.90,
    category: 'women',
    subcategory: 'pants',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80'
    ],
    sizes: ['36', '38', '40', '42'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Grey', hex: '#555555' }
    ],
    rating: 4.8,
    reviews: 142,
    badge: 'sale',
    description: 'Utilitarian pants in a technical nylon fabric with adjustable toggles at the ankle.',
    inStock: true
  },

  // Men's Clothing (8)
  {
    id: 'm-001',
    name: 'Monochrome Tech Hoodie',
    price: 389.90,
    category: 'men',
    subcategory: 'hoodies',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.9,
    reviews: 245,
    badge: 'trending',
    description: 'A heavyweight hoodie featuring water-resistant panels and hidden zip pockets.',
    inStock: true
  },
  {
    id: 'm-002',
    name: 'Relaxed Fit Poplin Shirt',
    price: 219.90,
    category: 'men',
    subcategory: 'shirts',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.7,
    reviews: 112,
    description: 'Crisp cotton poplin cut in a boxy, oversized silhouette.',
    inStock: true
  },
  {
    id: 'm-003',
    name: 'Pleated Wool Trousers',
    price: 349.90,
    originalPrice: 429.90,
    category: 'men',
    subcategory: 'trousers',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80'
    ],
    sizes: ['38', '40', '42', '44', '46'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Charcoal', hex: '#333333' }
    ],
    rating: 4.5,
    reviews: 86,
    badge: 'sale',
    description: 'Classic tailoring meets modern proportions. Double pleated front with a slight taper.',
    inStock: true
  },
  {
    id: 'm-004',
    name: 'Minimalist Bomber Jacket',
    price: 699.90,
    category: 'men',
    subcategory: 'coats',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80'
    ],
    sizes: ['M', 'G', 'GG'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.8,
    reviews: 134,
    badge: 'new',
    description: 'Sleek flight jacket stripped of all unnecessary hardware. Matte finish.',
    inStock: true
  },
  {
    id: 'm-005',
    name: 'Heavyweight Mock Neck T-Shirt',
    price: 159.90,
    category: 'men',
    subcategory: 'shirts',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Grey', hex: '#808080' }
    ],
    rating: 4.6,
    reviews: 320,
    description: 'Thick 300gsm cotton jersey with a structured collar.',
    inStock: true
  },
  {
    id: 'm-006',
    name: 'Textured Knit Sweater',
    price: 299.90,
    category: 'men',
    subcategory: 'hoodies',
    image: 'https://images.unsplash.com/photo-1614975059251-ed9285220b32?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1614975059251-ed9285220b32?w=800&q=80'
    ],
    sizes: ['M', 'G'],
    colors: [
      { name: 'Black/Grey', hex: '#111111' }
    ],
    rating: 4.4,
    reviews: 45,
    description: 'A loose-gauge distressed knit that adds brutalist texture to any outfit.',
    inStock: true
  },
  {
    id: 'm-007',
    name: 'Straight Leg Denim',
    price: 259.90,
    originalPrice: 329.90,
    category: 'men',
    subcategory: 'trousers',
    image: 'https://images.unsplash.com/photo-1542272604-780c85854fe4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542272604-780c85854fe4?w=800&q=80'
    ],
    sizes: ['38', '40', '42', '44'],
    colors: [
      { name: 'Washed Black', hex: '#2A2A2A' }
    ],
    rating: 4.7,
    reviews: 189,
    badge: 'sale',
    description: '14oz rigid Japanese denim washed down to a soft charcoal grey.',
    inStock: true
  },
  {
    id: 'm-008',
    name: 'Overcoat with Storm Flap',
    price: 1199.90,
    category: 'men',
    subcategory: 'coats',
    image: 'https://images.unsplash.com/photo-1532202802379-df93d543bac3?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1532202802379-df93d543bac3?w=800&q=80'
    ],
    sizes: ['M', 'G', 'GG'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 5.0,
    reviews: 24,
    badge: 'limited',
    description: 'A sweeping floor-length coat in technical wool gabardine.',
    inStock: false
  },

  // Accessories (7)
  {
    id: 'a-001',
    name: 'Matte Leather Tote',
    price: 589.90,
    category: 'accessories',
    subcategory: 'bags',
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.9,
    reviews: 156,
    badge: 'trending',
    description: 'Structured calfskin tote with gunmetal hardware and a suede interior.',
    inStock: true
  },
  {
    id: 'a-002',
    name: 'Angular Sunglasses',
    price: 249.90,
    category: 'accessories',
    subcategory: 'sunglasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.8,
    reviews: 312,
    description: 'Thick acetate frames with sharp geometric lines and pitch-black lenses.',
    inStock: true
  },
  {
    id: 'a-003',
    name: 'Industrial Roller Belt',
    price: 129.90,
    originalPrice: 179.90,
    category: 'accessories',
    subcategory: 'belts',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80'
    ],
    sizes: ['S/M', 'L/XL'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.5,
    reviews: 89,
    badge: 'sale',
    description: 'Heavy-duty nylon webbing with a quick-release matte metal buckle.',
    inStock: true
  },
  {
    id: 'a-004',
    name: 'Nylon Crossbody Bag',
    price: 319.90,
    category: 'accessories',
    subcategory: 'bags',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.6,
    reviews: 145,
    description: 'Compact utility bag featuring multiple waterproof zip compartments.',
    inStock: true
  },
  {
    id: 'a-005',
    name: 'Ribbed Beanie',
    price: 99.90,
    category: 'accessories',
    subcategory: 'hats',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Charcoal', hex: '#333333' }
    ],
    rating: 4.7,
    reviews: 210,
    description: 'Merino wool blend beanie knitted in a snug, low-profile fit.',
    inStock: true
  },
  {
    id: 'a-006',
    name: 'Leather Cardholder',
    price: 149.90,
    category: 'accessories',
    subcategory: 'bags',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.9,
    reviews: 320,
    badge: 'new',
    description: 'Slim four-slot cardholder in smooth full-grain leather.',
    inStock: true
  },
  {
    id: 'a-007',
    name: 'Oversized Silk Scarf',
    price: 189.90,
    originalPrice: 249.90,
    category: 'accessories',
    subcategory: 'hats',
    image: 'https://images.unsplash.com/photo-1584949514125-f0928e1d5203?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584949514125-f0928e1d5203?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Black/White', hex: '#111111' }
    ],
    rating: 4.4,
    reviews: 67,
    badge: 'sale',
    description: 'Abstract monochrome print on pure silk twill with hand-rolled edges.',
    inStock: true
  },

  // Jewelry (5)
  {
    id: 'j-001',
    name: 'Chunky Chain Necklace',
    price: 459.90,
    category: 'jewelry',
    subcategory: 'necklaces',
    image: 'https://images.unsplash.com/photo-1599643478524-fb66f7f45778?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1599643478524-fb66f7f45778?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Silver', hex: '#C0C0C0' }
    ],
    rating: 4.9,
    reviews: 185,
    badge: 'trending',
    description: 'Heavyweight curb chain in polished rhodium-plated brass.',
    inStock: true
  },
  {
    id: 'j-002',
    name: 'Signet Ring',
    price: 229.90,
    category: 'jewelry',
    subcategory: 'rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67963c9e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67963c9e?w=800&q=80'
    ],
    sizes: ['6', '7', '8', '9'],
    colors: [
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Matte Black', hex: '#222222' }
    ],
    rating: 4.7,
    reviews: 142,
    description: 'A brutalist take on the classic signet ring. Solid stainless steel.',
    inStock: true
  },
  {
    id: 'j-003',
    name: 'Minimalist Cuff Bracelet',
    price: 289.90,
    originalPrice: 359.90,
    category: 'jewelry',
    subcategory: 'bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Silver', hex: '#C0C0C0' }
    ],
    rating: 4.5,
    reviews: 95,
    badge: 'sale',
    description: 'A simple, open-ended cuff with a slightly hammered texture.',
    inStock: true
  },
  {
    id: 'j-004',
    name: 'Geometric Hoop Earrings',
    price: 159.90,
    category: 'jewelry',
    subcategory: 'earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Silver', hex: '#C0C0C0' }
    ],
    rating: 4.6,
    reviews: 210,
    description: 'Thick, small hoops with sharp edges instead of rounded curves.',
    inStock: true
  },
  {
    id: 'j-005',
    name: 'Onyx Pendant Necklace',
    price: 349.90,
    category: 'jewelry',
    subcategory: 'necklaces',
    image: 'https://images.unsplash.com/photo-1610438250910-01af18fb5dc5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1610438250910-01af18fb5dc5?w=800&q=80'
    ],
    sizes: ['OS'],
    colors: [
      { name: 'Silver/Black', hex: '#C0C0C0' }
    ],
    rating: 4.8,
    reviews: 78,
    badge: 'new',
    description: 'A razor-sharp rectangle of genuine black onyx suspended from a delicate box chain.',
    inStock: true
  },

  // Shoes (5)
  {
    id: 's-001',
    name: 'Platform Leather Boots',
    price: 899.90,
    category: 'shoes',
    subcategory: 'boots',
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80'
    ],
    sizes: ['35', '36', '37', '38', '39'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.9,
    reviews: 342,
    badge: 'trending',
    description: 'Knee-high boots featuring an exaggerated rubber platform sole and side-zip closure.',
    inStock: true
  },
  {
    id: 's-002',
    name: 'Monochrome Tech Sneakers',
    price: 649.90,
    originalPrice: 799.90,
    category: 'shoes',
    subcategory: 'sneakers',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810baa3?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810baa3?w=800&q=80'
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Triple Black', hex: '#000000' },
      { name: 'Chalk', hex: '#F0F0F0' }
    ],
    rating: 4.7,
    reviews: 512,
    badge: 'sale',
    description: 'Performance aesthetics in a lifestyle shoe. Layered mesh, suede, and synthetic panels.',
    inStock: true
  },
  {
    id: 's-003',
    name: 'Square Toe Loafers',
    price: 529.90,
    category: 'shoes',
    subcategory: 'loafers',
    image: 'https://images.unsplash.com/photo-1620610313364-77e8e50b4ba7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1620610313364-77e8e50b4ba7?w=800&q=80'
    ],
    sizes: ['39', '40', '41', '42', '43'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.5,
    reviews: 128,
    description: 'A modern update to the classic penny loafer with a severe squared-off toe.',
    inStock: true
  },
  {
    id: 's-004',
    name: 'Strappy Stiletto Heels',
    price: 459.90,
    category: 'shoes',
    subcategory: 'heels',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80'
    ],
    sizes: ['35', '36', '37', '38'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.6,
    reviews: 89,
    badge: 'new',
    description: 'Minimalist sandals with barely-there leather straps and a 100mm lacquered stiletto heel.',
    inStock: true
  },
  {
    id: 's-005',
    name: 'Chunky Chelsea Boots',
    price: 749.90,
    category: 'shoes',
    subcategory: 'boots',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80'
    ],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Black', hex: '#000000' }
    ],
    rating: 4.8,
    reviews: 215,
    description: 'The slip-on boot redefined with a massive lug sole and smooth calfskin upper.',
    inStock: true
  }
];
