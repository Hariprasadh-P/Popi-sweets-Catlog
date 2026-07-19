export interface Product {
  id: number;
  name: string;
  category: 'sweets' | 'snacks';
  subCategory: 'packaged' | 'jarred' | 'others';
  price: number;
  unit: string;        // e.g. "500g", "1 box", "250g jar"
  image: string;        // filename in assets/images/products/ or placeholder URL
  available: boolean;   // toggle true/false instead of deleting
  description?: string;
  tags?: string[];      // e.g. ['bestseller', 'new']
}
