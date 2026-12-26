// ÉLVARA — Product & Editorial Data Module
// All products are stored as an array of objects and rendered dynamically via map().
import heroSlide1 from '../assets/images/hero-1.jpg';
import productTote from '../assets/images/product-tote.jpg';

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'shop', label: 'Shop', href: '#collection' },
  { id: 'men', label: 'Men', href: '#collection', filterCategory: 'Men' },
  { id: 'women', label: 'Women', href: '#collection', filterCategory: 'Women' },
  { id: 'collections', label: 'Collections', href: '#featured-edit' },
  { id: 'story', label: 'Our Story', href: '#our-story' },
];

export const BRAND_VALUES = [
  'Complimentary Shipping Across India',
  'Natural Italian & Organic Fabrics',
  'Small-Batch Artisanal Craftsmanship',
  '14-Day Effortless Returns',
];

export const HERO_SLIDES = [
  {
    id: 'hero-1',
    image: heroSlide1,
    alt: 'Woman in a tailored warm ivory cashmere coat and taupe-charcoal suiting in a sunlit minimalist travertine architectural gallery',
    eyebrow: 'Autumn / Winter Edit',
  },
  {
    id: 'hero-2',
    image:
      'https://images.pexels.com/photos/5119921/pexels-photo-5119921.jpeg?auto=compress&cs=tinysrgb&w=1800',
    alt: 'Three models wearing tailored taupe trench coats over ivory and charcoal turtlenecks in soft sunlight',
    eyebrow: 'The Seasonal Campaign',
  },
  {
    id: 'hero-3',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&h=1020&q=85',
    alt: 'High-fashion editorial woman in tailored coat and leather gloves against minimalist curved architecture',
    eyebrow: 'Signature Tailoring',
  },
];

export const BANNER_MEDIA = {
  image:
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85',
  alt: 'ÉLVARA minimalist seasonal campaign celebrating understated luxury silhouettes',
};

export const STORY_MEDIA = {
  image:
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85',
  alt: 'Curated neutral garments and natural linen fabrics inside the ÉLVARA atelier',
};

export const CATEGORIES = [
  {
    id: 'cat-men',
    title: 'ÉLVARA MEN',
    filterValue: 'Men',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
    alt: 'Tailored neutral menswear blazer and refined silhouette',
  },
  {
    id: 'cat-women',
    title: 'ÉLVARA WOMEN',
    filterValue: 'Women',
    image:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85',
    alt: 'Refined womenswear coat in warm neutral tones',
  },
  {
    id: 'cat-accessories',
    title: 'ACCESSORIES',
    filterValue: 'Accessories',
    image: productTote,
    alt: 'Sculptural warm taupe calfskin leather tote bag on a honed travertine plinth',
  },
  {
    id: 'cat-footwear',
    title: 'FOOTWEAR',
    filterValue: 'Footwear',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85',
    alt: 'Minimalist crafted footwear in understated neutral finish',
  },
];

export const FILTER_CATEGORIES = ['All', 'Men', 'Women', 'Accessories', 'Footwear'];

export const PRODUCTS = [
  {
    id: 'elv-001',
    name: 'Sora Tailored Camel Coat',
    category: 'Men',
    price: 18900,
    originalPrice: 22500,
    badge: 'Bestseller',
    image:
      'https://images.pexels.com/photos/6211656/pexels-photo-6211656.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Sora Tailored Camel Coat styled over a fine-knit turtleneck in minimalist studio lighting',
  },
  {
    id: 'elv-002',
    name: 'Aurelia Double-Faced Trench',
    category: 'Women',
    price: 24500,
    originalPrice: null,
    badge: 'New',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85',
    alt: 'Aurelia Double-Faced Trench coat in soft camel beige',
  },
  {
    id: 'elv-003',
    name: 'Valen Structured Calfskin Tote',
    category: 'Accessories',
    price: 15800,
    originalPrice: 18900,
    badge: 'Bestseller',
    image: productTote,
    alt: 'Valen Structured Calfskin Tote in smooth warm taupe leather on a honed ivory travertine plinth',
  },
  {
    id: 'elv-004',
    name: 'Lucia Leather Monk Strap',
    category: 'Footwear',
    price: 14200,
    originalPrice: null,
    badge: 'New',
    image:
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=85',
    alt: 'Lucia Leather Monk Strap shoes crafted in rich burnished brown calfskin',
  },
  {
    id: 'elv-005',
    name: 'Kairo Belted Wool Overcoat',
    category: 'Men',
    price: 27900,
    originalPrice: 32000,
    badge: null,
    image:
      'https://images.pexels.com/photos/29571692/pexels-photo-29571692.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Kairo Belted Wool Overcoat in warm oatmeal beige with tailored lapels',
  },
  {
    id: 'elv-006',
    name: 'Celeste Tailored Wool Coat',
    category: 'Women',
    price: 19400,
    originalPrice: null,
    badge: 'New',
    image:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85',
    alt: 'Celeste Tailored Wool Coat in dark refined check styling',
  },
  {
    id: 'elv-007',
    name: 'Solis Woven Cashmere Scarf',
    category: 'Accessories',
    price: 7800,
    originalPrice: 9200,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=85',
    alt: 'Solis Woven Cashmere Scarf in neutral ivory, espresso, and taupe',
  },
  {
    id: 'elv-008',
    name: 'Maris Minimal Leather Boot',
    category: 'Footwear',
    price: 19600,
    originalPrice: 22900,
    badge: 'Bestseller',
    image:
      'https://images.pexels.com/photos/27256473/pexels-photo-27256473.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Maris Minimal Leather Boot displayed on architectural ivory blocks',
  },
];

export const FOOTER_NAV = [
  { label: 'Shop', href: '#collection', filterCategory: 'All' },
  { label: 'Men', href: '#collection', filterCategory: 'Men' },
  { label: 'Women', href: '#collection', filterCategory: 'Women' },
  { label: 'Collections', href: '#featured-edit' },
  { label: 'Our Story', href: '#our-story' },
];

export const FOOTER_CARE = [
  { label: 'Contact', href: '#newsletter' },
  { label: 'FAQs', href: '#our-story' },
  { label: 'Shipping Information', href: '#collection' },
  { label: 'Returns', href: '#collection' },
];

export const FOOTER_SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
];
