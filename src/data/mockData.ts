import { Department, Product, Review } from '@/types/store';
import { INITIAL_PRODUCTS } from './initialProducts';

export const DEPARTMENTS: Department[] = [
  { id: 'all', name: 'Explore All Collections', icon: 'apps' },
  { id: 'fashion', name: 'Fashion & Accessories', icon: 'apparel', count: 'Collection' },
  { id: 'decor', name: 'Home Décor & Living', icon: 'palette', count: 'Collection' },
  { id: 'furniture', name: 'Premium Furniture', icon: 'chair', count: 'Collection' },
  { id: 'gifts', name: 'Gifts & Lifestyle', icon: 'redeem', count: 'Collection' },
];

export const HERO_HIGHLIGHTS: Product[] = INITIAL_PRODUCTS.slice(0, 4);
export const HOT_DEALS: Product[] = INITIAL_PRODUCTS.filter((p) => p.discountBadge || p.tag);
export const TOYS_SECTION: Product[] = [];
export const CHAIRS_SECTION: Product[] = [];
export const SHOES_SECTION: Product[] = [];
export const FASHION_SECTION: Product[] = INITIAL_PRODUCTS.filter((p) => p.category === 'fashion');
export const DECOR_SECTION: Product[] = INITIAL_PRODUCTS.filter((p) => p.category === 'decor');
export const FURNITURE_SECTION: Product[] = INITIAL_PRODUCTS.filter((p) => p.category === 'furniture');
export const GIFTS_SECTION: Product[] = INITIAL_PRODUCTS.filter((p) => p.category === 'gifts');

export const TESTIMONIALS: Review[] = [
  {
    id: 'rev-1',
    author: 'Karthik R.',
    location: 'Verified Buyer • Salem (Opp. Nirmal Skywin Mall)',
    rating: 5,
    date: 'Verified In-Store & WhatsApp • Yesterday',
    title: '"Visited the Salem showroom — phenomenal craftsmanship!"',
    comment:
      'Visited their flagship store directly opposite Nirmal Skywin Mall in Salem. Exceptional bamboo seating, crystal bracelets, and unique car décor. Got the 10% discount applied instantly via code LEGACY10 on WhatsApp!',
    verifiedBuyer: true,
    avatarColor: 'bg-[#a83223] text-white',
  },
  {
    id: 'rev-2',
    author: 'Divya M.',
    location: 'Verified Client • Coimbatore',
    rating: 5,
    date: 'Verified WhatsApp Order • 3 days ago',
    title: '"Stunning home accents & seamless WhatsApp ordering"',
    comment:
      'Ordered luxury lifestyle accents via WhatsApp (+91 63818 69083). Prompt response from their concierge, and the delivery arrived in Coimbatore within 24 hours in secure museum-grade packaging.',
    verifiedBuyer: true,
    avatarColor: 'bg-[#3f6182] text-white',
  },
  {
    id: 'rev-3',
    author: 'Priya & Ramesh S.',
    location: 'Verified Client • Chennai',
    rating: 5,
    date: 'Verified Order • 1 week ago',
    title: '"Bespoke furniture quality with genuine luxury feel"',
    comment:
      'We furnished our living room with their hand-prepared bamboo furniture and décor pieces. Outstanding durability, comfortable finishes, and 10% seasonal discount. Mohanraj Legacy is top-class.',
    verifiedBuyer: true,
    avatarColor: 'bg-[#7c5400] text-white',
  },
  {
    id: 'rev-4',
    author: 'Suresh Kumar',
    location: 'Verified Buyer • Bangalore',
    rating: 5,
    date: 'Verified Order • 1 week ago',
    title: '"Quick delivery and genuine gemstone bracelets"',
    comment:
      'Bought the astrology crystal bracelet and Dragon glow keychain. The stones are authentic and beautifully polished. Chatting on WhatsApp to confirm size was very convenient.',
    verifiedBuyer: true,
    avatarColor: 'bg-[#2e7d32] text-white',
  },
  {
    id: 'rev-5',
    author: 'Meenakshi N.',
    location: 'Verified Client • Salem',
    rating: 5,
    date: 'Verified In-Store • 2 weeks ago',
    title: '"A pride for Salem — true luxury experience!"',
    comment:
      'So glad to have Mohanraj Legacy right opposite Nirmal Skywin Mall in Salem. The jewelry collections and home living accents are curated with true elegance. Excellent hospitality by the staff.',
    verifiedBuyer: true,
    avatarColor: 'bg-[#c06c54] text-white',
  },
  {
    id: 'rev-6',
    author: 'Arvind V.',
    location: 'Verified Client • Erode',
    rating: 5,
    date: 'Verified Order • 2 weeks ago',
    title: '"Prompt doorstep delivery & 10% discount verified"',
    comment:
      'Messaged on WhatsApp (+91 63818 69083) and ordered with code LEGACY10. Delivered right to our door in Erode without any hassle. Will definitely order again.',
    verifiedBuyer: true,
    avatarColor: 'bg-[#5c6bc0] text-white',
  },
];

export const INSTAGRAM_PHOTOS: string[] = [];
