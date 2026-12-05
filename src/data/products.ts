export interface Product {
  id: string;
  slug?: string;
  name: string;
  price: number;
  category: string;
  stone?: string;
  description: string;
  image: string;
  images?: string[];
  featured?: boolean;
}

// Live products & categories are loaded dynamically from MongoDB / API
export const products: Product[] = [];
export const categories: string[] = ["All"];
