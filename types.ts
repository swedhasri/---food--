
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  image: string;
  categories: string[];
  products: Product[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  restaurantId: string;
}

export interface Order {
  id: string;
  restaurantName: string;
  status: 'preparing' | 'on-the-way' | 'delivered';
  total: number;
  date: string;
  items: string[];
}
