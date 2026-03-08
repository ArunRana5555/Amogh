// =============================================
//  TORANI INDIA — SITE DATA & CONSTANTS
// =============================================

export const COLORS = {
  cream:     '#F5F0E8',
  gold:      '#C4A96A',
  darkGold:  '#9E7A3A',
  charcoal:  '#1A1A1A',
  warmWhite: '#FDFAF5',
  blush:     '#E8D5C4',
  deepBrown: '#2C1810',
  muted:     '#8A7968',
};

// ---------- Navigation ----------
export const NAV_ITEMS = [
  { label: 'New Arrivals',    href: '/collections/new-arrivals' },
  { label: 'Celebrity Closet', href: '/collections/celebrity-closet' },
  {
    label: 'Collections', href: '/collections',
    sub: [
      'Jogiya','Malka','Taal','Mohini','Saanjh','Chhuttee',
      'Leela','Juloos','One Of A Kind','Jawani Jaaneman',
      'Pardes','Rafu','Sindhu','Kairee','Mithyaa',
      'Chandni Raatein','Gudiya Rani','Rasiya','Naveli','Kaaya',
    ],
  },
  {
    label: 'Women', href: '/collections/women',
    sub: ['Women – All','Kurtas','Kaftans','Sarees','Blouses','Lehengas','Anarkalis','Shararas','Dresses','Jackets & Capes','Co-ord Sets','Odhnis & Veils'],
    occasions: ['Haldi','Engagement','Everyday Luxury','Mehendi & Sangeet','Cocktail','Bridesmaids','Bridal Wear','Destination Wedding'],
  },
  {
    label: 'Men', href: '/collections/men',
    sub: ['Men – All','Kurta Set','Dhoti Set','Bandi Set','Jacket Set','Sherwani Set','Men Upper','Shawls & Stoles'],
    occasions: ['Haldi','Engagement','Everyday Luxury','Mehendi & Sangeet','Cocktail','Grooms Wear','Destination Wedding'],
  },
  {
    label: 'Kids Wear', href: '/collections/kids',
    sub: ['Kids – All','Girls','Boys'],
  },
  {
    label: 'Accessories', href: '/collections/accessories',
    sub: ['Bags','Belts','Topis','Scarves','Hair Accessories','Miscellaneous'],
  },
  { label: 'Client Diaries', href: '/collections/client-diaries' },
  {
    label: 'Clearance Sale', href: '#',
    sub: ['Damage Items','Individuals'],
  },
];

// ---------- Hero Slides ----------
export const HERO_SLIDES = [
  {
    bg:       'linear-gradient(135deg, #8B4513 0%, #D2691E 40%, #F4A460 70%, #DEB887 100%)',
    title:    'JOGIYA',
    subtitle: 'New Collection',
    desc:     'Where tradition meets timeless elegance',
    accent:   '#F4A460',
    cta:      'Shop Now',
  },
  {
    bg:       'linear-gradient(135deg, #2C1810 0%, #6B3A2A 40%, #C4805A 70%, #E8C4A0 100%)',
    title:    'MALKA',
    subtitle: 'Bridal Edit',
    desc:     'Crafted for your most precious moments',
    accent:   '#C4805A',
    cta:      'Explore Bridal',
  },
  {
    bg:       'linear-gradient(135deg, #1A1A2E 0%, #4A3060 40%, #8B5A9E 70%, #C4A0D4 100%)',
    title:    'TAAL',
    subtitle: 'Celebrity Closet',
    desc:     'As worn by icons of Indian cinema',
    accent:   '#C4A0D4',
    cta:      'Celebrity Looks',
  },
  {
    bg:       'linear-gradient(135deg, #0D3B2E 0%, #1A6B50 40%, #4CAF80 70%, #A8D5C0 100%)',
    title:    'MOHINI',
    subtitle: 'Festive Season',
    desc:     'Celebrate every moment in couture',
    accent:   '#4CAF80',
    cta:      'Shop Festive',
  },
];

// ---------- Women Categories ----------
export const WOMEN_CATEGORIES = [
  { name: 'KURTAS',   color: '#C4805A', href: '/collections/kurtas' },
  { name: 'KAFTANS',  color: '#8B5A9E', href: '/collections/kaftans' },
  { name: 'SAREES',   color: '#1A6B50', href: '/collections/sarees' },
  { name: 'LEHENGAS', color: '#C4A96A', href: '/collections/lehengas' },
  { name: 'ANARKALIS',color: '#8B4513', href: '/collections/anarkalis' },
  { name: 'SHARARAS', color: '#2C3E8A', href: '/collections/shararas' },
  { name: 'DRESSES',  color: '#8E4B6B', href: '/collections/dresses' },
  { name: 'BLOUSES',  color: '#5A7A3A', href: '/collections/blouses' },
];

// ---------- Men Categories ----------
export const MEN_CATEGORIES = [
  { name: 'KURTA SET',   color: '#C4A96A', href: '/collections/men-kurta-sets' },
  { name: 'DHOTI SET',   color: '#8B4513', href: '/collections/dhoti-sets' },
  { name: 'BANDI SET',   color: '#1A6B50', href: '/collections/bandi-sets' },
  { name: 'JACKET SET',  color: '#4A3060', href: '/collections/jacket-set' },
  { name: 'SHERWANI',    color: '#2C3E8A', href: '/collections/sherwani' },
  { name: 'MEN UPPER',   color: '#8E4B6B', href: '/collections/men-upper' },
  { name: 'SHAWLS',      color: '#C4805A', href: '/collections/shawls-and-stoles' },
];

// ---------- Bestsellers ----------
export const BESTSELLERS = [
  {
    id: 'suhana-kanak',
    name: 'Suhana Khan in our Custom Kanak Dil Meher Lehenga Set',
    price: '₹1,69,500',
    tag: 'Celebrity Pick',
    category: 'Lehenga',
    color1: '#C4805A',
    color2: '#8B4513',
    href: '/products/suhana-kanak',
  },
  {
    id: 'shilpa-zehra',
    name: 'Shilpa Shetty in our Zehra Mahtabe Fareedan Gharara Set',
    price: '₹2,75,500',
    tag: 'Bestseller',
    category: 'Gharara',
    color1: '#8B5A9E',
    color2: '#4A3060',
    href: '/products/shilpa-zehra',
  },
  {
    id: 'malavika-siyahi',
    name: 'Malavika Mohanan in our Siyahi Vanya Lehenga Set',
    price: '₹1,58,500',
    tag: 'New Arrival',
    category: 'Lehenga',
    color1: '#1A6B50',
    color2: '#0D3B2E',
    href: '/products/malavika-siyahi',
  },
  {
    id: 'janhvi-rangili',
    name: 'Janhvi Kapoor in our Custom Rangili Dhruvi Drashti Lehenga Set',
    price: '₹2,14,500',
    tag: 'Custom',
    category: 'Lehenga',
    color1: '#C4A96A',
    color2: '#9E7A3A',
    href: '/products/janhvi-rangili',
  },
];

// ---------- Icons / Celebrity Features ----------
export const CELEBRITY_ICONS = [
  {
    name: 'ISHA AMBANI PIRAMAL',
    item: 'Custom Dil-Rang Jharonka Lehenga Set',
    desc: 'Inspired by the windows of Ancient Gujarat, adorned with heart symbols representing the joyous union of Anant Ambani & Radhika Merchant.',
    color1: '#8B4513',
    color2: '#F4A460',
    hasVideo: true,
    videoUrl: 'https://www.youtube.com/watch?v=X5UBb1DTXgo',
    large: true,
  },
  {
    name: 'RISHAB RIKHIRAM SHARMA',
    item: 'Dahre Anjum Sherwani Set',
    color1: '#1A6B50',
    color2: '#0D3B2E',
    large: false,
  },
  {
    name: 'VARUN DHAWAN',
    item: 'Mehre Arham Zara Kurta Set',
    color1: '#2C3E8A',
    color2: '#1A2450',
    large: false,
  },
];

// ---------- Wedding Edits ----------
export const WEDDING_EDITS = [
  { name: 'IVORY BRIDAL EDIT', bg: '#E8D5C4', textColor: '#1A1A1A', href: '/collections/ivory-bridal-edit' },
  { name: 'ETERNAL PARTNERS',  bg: '#C4A96A', textColor: 'white',   href: '/collections/eternal-partners' },
  { name: 'WEDDING FESTIVITIES', bg: '#8B4513', textColor: 'white', href: '/collections/wedding-festivities' },
  { name: 'INDIA MODERN LOOKS',  bg: '#1A6B50', textColor: 'white', href: '/collections/india-modern-looks' },
];

// ---------- Budget Sections ----------
export const BUDGET_OPTIONS = [
  { label: 'UNDER ₹30,000', bg: '#F5F0E8', accent: '#C4A96A', textColor: '#1A1A1A', href: '/collections/shop-under-30000' },
  { label: 'UNDER ₹60,000', bg: '#1A1A1A', accent: '#C4A96A', textColor: 'white',   href: '/collections/shop-under-60000' },
  { label: 'UNDER ₹90,000', bg: '#8B4513', accent: 'white',   textColor: 'white',   href: '/collections/shop-under-90000' },
];

// ---------- Shop by Category (Women grid) ----------
export const SHOP_GRID_WOMEN = [
  { name: 'LEHENGAS',      color1: '#C4A96A', color2: '#9E7A3A' },
  { name: 'BLOUSES',       color1: '#5A7A3A', color2: '#3A5020' },
  { name: 'SAREES',        color1: '#1A6B50', color2: '#0D3B2E' },
  { name: 'JACKETS & CAPES', color1: '#4A3060', color2: '#2C1840' },
  { name: 'KURTAS',        color1: '#C4805A', color2: '#8B4513' },
  { name: 'ANARKALIS',     color1: '#8E4B6B', color2: '#5A2040' },
];

// ---------- Blog Posts ----------
export const BLOG_POSTS = [
  {
    slug: 'holi-outfit-ideas',
    title: 'Holi Outfit Ideas with Torani: Ethnic Looks That Celebrate Colour',
    excerpt: 'Holi has a way of pulling you back into memory, even before the first splash of colour hits. The morning air carries the faint scent of gulal, and laughter echoes across rooftops...',
    date: 'March 2025',
    color1: '#8B4513', color2: '#D2691E',
  },
  {
    slug: 'crafting-memories-couture',
    title: 'Crafting Memories in Couture: Designer Collections for the New Wedding Season',
    excerpt: 'A wedding isn\'t just one day. It\'s a feeling that begins months in advance, with fabrics you keep touching even when you\'re just browsing...',
    date: 'February 2025',
    color1: '#1A6B50', color2: '#4CAF80',
  },
  {
    slug: 'from-loom-to-lehenga',
    title: 'From Loom to Lehenga: The Craft Behind Torani\'s Signature Fabrics',
    excerpt: 'Every Torani garment begins long before it becomes a silhouette — in the hands of master weavers, embroiderers and craftspeople across India...',
    date: 'January 2025',
    color1: '#4A3060', color2: '#8B5A9E',
  },
];

// ---------- Trust Bar ----------
export const TRUST_ITEMS = [
  { icon: '✦', text: '100% Handcrafted' },
  { icon: '◈', text: 'Secure Payments' },
  { icon: '✈', text: 'Worldwide Shipping' },
  { icon: '◇', text: 'Design Customization' },
  { icon: '◉', text: '24/7 Support' },
];

// ---------- Footer Links ----------
export const FOOTER_LINKS = [
  {
    title: 'Celebrity Closet',
    links: [
      { label: 'Celebrity Lehengas', href: '/collections/celebrity-lehenga' },
      { label: 'Celebrity Sarees',   href: '/collections/celebrity-saree' },
    ],
  },
  {
    title: 'Shop By Occasion',
    links: [
      { label: 'Engagement Edit',     href: '/collections/engagement-edit' },
      { label: 'Haldi Edit',          href: '/collections/haldi' },
      { label: 'Mehendi & Sangeet',   href: '/collections/mehendi-sangeet-edit' },
      { label: 'Cocktail Edit',       href: '/collections/cocktail-edit' },
    ],
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'Bridal Edit',   href: '/collections/for-the-bride' },
      { label: 'Groomal Edit',  href: '/collections/groomal-edit' },
      { label: 'Pastels',       href: '/collections/pastels' },
      { label: 'Velvets',       href: '/collections/velvets' },
      { label: 'Bestsellers',   href: '/collections/bestsellers' },
    ],
  },
  {
    title: 'Bridal Closet',
    links: [
      { label: 'Bridal Lehengas',    href: '/collections/bridal-lehengas' },
      { label: 'Bridal Sarees',      href: '/collections/bridal-sarees' },
      { label: 'Bridal Kurtas',      href: '/collections/bridal-kurtas' },
      { label: 'Bridal Accessories', href: '/collections/bridal-accessories' },
    ],
  },
  {
    title: 'Help & Info',
    links: [
      { label: 'Size Guide',       href: '/pages/size-chart' },
      { label: 'FAQ',              href: '/pages/faq' },
      { label: 'About Us',         href: '/pages/about-us' },
      { label: 'Contact Us',       href: '/pages/contact-us' },
      { label: 'Return Policy',    href: '/pages/return-policy' },
      { label: 'Privacy Policy',   href: '/pages/privacy-policy' },
      { label: 'Gift Cards',       href: '/collections/torani-gift-card' },
      { label: 'Blogs',            href: '/blogs' },
    ],
  },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/toraniofficial/' },
  { name: 'Facebook',  href: 'https://www.facebook.com/toraniofficial/' },
  { name: 'Pinterest', href: 'https://in.pinterest.com/toraniindia/' },
  { name: 'YouTube',   href: 'https://www.youtube.com/channel/UCYbHS4ENetpikraKxdMf6OA' },
  { name: 'Twitter',   href: 'https://twitter.com/toraniofficial' },
  { name: 'LinkedIn',  href: 'https://in.linkedin.com/company/torani-india' },
];

// ---------- Ticker Messages ----------
export const TICKER_ITEMS = [
  '✦ NEW ARRIVALS',
  '✦ CELEBRITY CLOSET',
  '✦ JOGIYA COLLECTION',
  '✦ FREE SHIPPING WORLDWIDE',
  '✦ 100% HANDCRAFTED COUTURE',
  '✦ CUSTOMIZATION AVAILABLE',
  '✦ CLEARANCE SALE NOW ON',
];
