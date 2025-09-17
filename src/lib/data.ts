
import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Acoustic Guitar',
    description: 'A beautiful handcrafted acoustic guitar with a rich, warm tone. Perfect for beginners and professionals alike.',
    price: 299.99,
    category: 'Musical Instruments',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfeiMoV2MndWtOr8-mpdrJnJBEwqmaX8hQfg&s',
    imageHint: 'acoustic guitar',
    reviews: [
        { id: 'r1', author: 'Alex Johnson', rating: 5, text: 'Absolutely love this guitar! The sound is incredible for the price.', date: '2024-05-15' },
        { id: 'r2', author: 'Maria Garcia', rating: 4, text: 'Great for beginners. Easy to play and stays in tune well.', date: '2024-05-20' },
    ],
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Long-lasting battery and comfortable fit.',
    price: 199.99,
    category: 'Electronics',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSVBaiVgoSXlBlEeuqTBVmxFiv1yF_lJJExg&s',
    imageHint: 'headphones',
    reviews: [
        { id: 'r3', author: 'Sam Lee', rating: 5, text: 'The noise cancellation is top-notch. Perfect for my daily commute.', date: '2024-06-01' },
        { id: 'r4', author: 'Jessica Chen', rating: 4, text: 'Comfortable for long listening sessions, but the bass could be stronger.', date: '2024-06-05' },
    ],
  },
  {
    id: '3',
    name: 'Modern Bookshelf',
    description: 'A sleek and stylish bookshelf to organize your favorite reads. Made from sustainable wood.',
    price: 149.99,
    category: 'Furniture',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQoL7wqQXHgH-_uYlASMyNmTW_dh9bBROGRA&s',
    imageHint: 'bookshelf',
    reviews: [
      { id: 'r5', author: 'Ben Carter', rating: 5, text: 'Looks fantastic in my living room. Very sturdy and easy to assemble.', date: '2024-04-10' },
    ],
  },
  {
    id: '4',
    name: 'Espresso Machine',
    description: 'Brew cafe-quality espresso at home with this professional-grade machine. Easy to use and clean.',
    price: 499.99,
    category: 'Home Appliances',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL4dMbqdZplPC8LkLtvsQ2d7A1E2wV9JE-lA&s',
    imageHint: 'espresso machine',
    reviews: [
        { id: 'r6', author: 'Olivia Martinez', rating: 5, text: 'My morning coffee has never been better. Worth every penny!', date: '2024-06-12' },
    ],
  },
  {
    id: '5',
    name: 'Yoga Mat',
    description: 'A premium, non-slip yoga mat that provides excellent cushioning and support for your practice.',
    price: 49.99,
    category: 'Sports & Outdoors',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNs1l9tRxOYj5Ungf2qLmt83gicq0hSwsnFA&s',
    imageHint: 'yoga mat',
    reviews: [
        { id: 'r7', author: 'David Kim', rating: 4, text: 'Good grip and comfortable, but it had a slight smell at first.', date: '2024-05-28' },
        { id: 'r8', author: 'Emily White', rating: 5, text: 'Perfect thickness and the non-slip surface is great for hot yoga.', date: '2024-06-02' },
    ],
  },
  {
    id: '6',
    name: 'Leather Backpack',
    description: 'A durable and stylish leather backpack with multiple compartments for all your essentials.',
    price: 179.99,
    category: 'Accessories',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnt7hK0wLzJvLM6klC7ckYXQauplUSJ5_9AQ&s',
    imageHint: 'leather backpack',
    reviews: [
      { id: 'r13', author: 'Chris Taylor', rating: 4, text: 'Great backpack for daily use. High quality leather.', date: '2024-07-05' },
    ],
  },
    {
    id: '7',
    name: 'Smartwatch',
    description: 'Stay connected and track your fitness goals with this feature-packed smartwatch. Syncs with your smartphone.',
    price: 249.99,
    category: 'Electronics',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUZO8SuUc4VST5PSxUFJmMAU5u_Hu-OsHDuQ&s',
    imageHint: 'smartwatch',
    reviews: [
        { id: 'r9', author: 'Michael Brown', rating: 5, text: 'Battery life is amazing and the fitness tracking is very accurate.', date: '2024-06-10' },
    ],
  },
  {
    id: '8',
    name: 'Ceramic Mug Set',
    description: 'A set of four beautifully designed ceramic mugs, perfect for your morning coffee or tea.',
    price: 39.99,
    category: 'Kitchenware',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeDWuGMI7PzzT1UyAW-f1qVQ8s9-34y1AYVA&s',
    imageHint: 'ceramic mugs',
    reviews: [
        { id: 'r10', author: 'Sophia Williams', rating: 5, text: 'These mugs are so cute and the quality is excellent.', date: '2024-06-08' },
    ],
  },
  {
    id: '9',
    name: 'Classic Cotton T-Shirt',
    description: 'A soft and comfortable 100% cotton t-shirt. A wardrobe essential, perfect for everyday wear.',
    price: 24.99,
    category: 'Apparel',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrryRddXToBofvGg_V7EP_Nxfbs3FXb_ETnw&s',
    imageHint: 't-shirt',
    reviews: [
      { id: 'r11', author: 'Casey Jones', rating: 5, text: 'Super soft and fits perfectly. I bought it in three colors!', date: '2024-07-01' },
      { id: 'r12', author: 'Alex Ray', rating: 4, text: 'Good quality for the price. It did shrink a little after the first wash though.', date: '2024-07-03' },
    ],
  },
];
