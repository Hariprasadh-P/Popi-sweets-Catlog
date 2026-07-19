import { Product } from '../core/models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Kaju Katli',
    category: 'sweets',
    subCategory: 'packaged',
    price: 600,
    unit: '500g box',
    image: 'assets/images/products/kaju-katli.png',
    available: true,
    description: 'Delectable and rich melt-in-the-mouth cashew fudge decorated with authentic silver foil. Prepared using premium quality Goan cashews.',
    tags: ['Bestseller', 'Festive Special']
  },
  {
    id: 2,
    name: 'Spiced Gulab Jamun',
    category: 'sweets',
    subCategory: 'jarred',
    price: 320,
    unit: '1kg jar',
    image: 'assets/images/products/gulab-jamun.png',
    available: true,
    description: 'Soft, spongy milk-solid dumplings deep-fried and soaked in sugar syrup flavored with green cardamom and saffron threads.',
    tags: ['Traditional']
  },
  {
    id: 3,
    name: 'Kesariya Motichoor Laddu',
    category: 'sweets',
    subCategory: 'packaged',
    price: 250,
    unit: '500g box',
    image: 'assets/images/products/kaju-katli.png', // Reuse for demo
    available: true,
    description: 'Deliciously soft golden pearls made from gram flour, fried in pure desi ghee, and infused with saffron and crunchy melon seeds.',
    tags: ['New', 'Pure Ghee']
  },
  {
    id: 4,
    name: 'Spicy Masala Chivda',
    category: 'snacks',
    subCategory: 'packaged',
    price: 120,
    unit: '250g packet',
    image: 'assets/images/products/spicy-chivda.png',
    available: true,
    description: 'Light and crispy roasted flattened rice mixture with crunchy peanuts, roasted split chickpeas, cashews, and aromatic spices.',
    tags: ['Bestseller', 'Tea-time Snack']
  },
  {
    id: 5,
    name: 'Traditional Mango Pickle',
    category: 'snacks',
    subCategory: 'jarred',
    price: 180,
    unit: '400g jar',
    image: 'assets/images/products/mango-pickle.png',
    available: true,
    description: 'Tangy, spicy, and authentic Indian pickle made with raw mangoes, cold-pressed mustard oil, and a unique blend of roasted spices.',
    tags: ['Homemade']
  },
  {
    id: 6,
    name: 'Hot & Sour Pickle Mix',
    category: 'snacks',
    subCategory: 'jarred',
    price: 190,
    unit: '400g jar',
    image: 'assets/images/products/mango-pickle.png', // Reuse for demo
    available: true,
    description: 'A traditional spicy pickle featuring mixed vegetables including green chilies, raw mango, lime, and carrots marinated in aromatic oils.',
    tags: ['Traditional']
  },
  {
    id: 7,
    name: 'Kerala Banana Chips',
    category: 'snacks',
    subCategory: 'packaged',
    price: 140,
    unit: '200g packet',
    image: 'assets/images/products/spicy-chivda.png', // Reuse for demo
    available: true,
    description: 'Crispy and thin raw banana wafers cooked in pure cold-pressed coconut oil, seasoned with a light touch of salt and turmeric.',
    tags: ['Crispy']
  },
  {
    id: 8,
    name: 'Roasted Masala Peanuts',
    category: 'snacks',
    subCategory: 'others',
    price: 90,
    unit: '200g packet',
    image: 'assets/images/products/spicy-chivda.png', // Reuse for demo
    available: true,
    description: 'Crunchy and flavorful whole peanuts roasted to perfection and coated with a tangy, spicy red chili and chat masala seasoning.',
    tags: ['Snack Alert']
  }
];
