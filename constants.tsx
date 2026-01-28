
import { Restaurant, Order } from './types';

export const CATEGORIES = [
  { id: '1', name: 'Burger', icon: '🍔' },
  { id: '2', name: 'Pizza', icon: '🍕' },
  { id: '3', name: 'Sushi', icon: '🍣' },
  { id: '4', name: 'Coffee', icon: '☕' },
  { id: '5', name: 'Dessert', icon: '🍰' },
  { id: '6', name: 'Healthy', icon: '🥗' },
  { id: '7', name: 'Mexican', icon: '🌮' },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'res-1',
    name: 'Burger Haven',
    rating: 4.8,
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80',
    categories: ['Burger', 'Fast Food'],
    products: [
      { id: 'p1', name: 'Classic Cheeseburger', description: 'Juicy beef patty with cheddar and secret sauce', price: 12.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', category: 'Burger' },
      { id: 'p2', name: 'Truffle Fries', description: 'Hand-cut fries with truffle oil and parmesan', price: 6.50, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', category: 'Sides' },
    ]
  },
  {
    id: 'res-2',
    name: 'Pizza Romana',
    rating: 4.6,
    deliveryTime: '25-40 min',
    deliveryFee: 0.00,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    categories: ['Pizza', 'Italian'],
    products: [
      { id: 'p3', name: 'Margherita', description: 'Fresh tomatoes, mozzarella, and basil', price: 14.99, image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&q=80', category: 'Pizza' },
      { id: 'p4', name: 'Pepperoni Feast', description: 'Double pepperoni with spicy honey drizzle', price: 16.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80', category: 'Pizza' },
    ]
  },
  {
    id: 'res-3',
    name: 'Sakura Sushi',
    rating: 4.9,
    deliveryTime: '30-45 min',
    deliveryFee: 2.50,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    categories: ['Sushi', 'Japanese'],
    products: [
      { id: 'p5', name: 'Salmon Nigiri Set', description: '8 pieces of fresh Atlantic salmon', price: 22.00, image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400&q=80', category: 'Sushi' },
    ]
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-123',
    restaurantName: 'Burger Haven',
    status: 'delivered',
    total: 32.48,
    date: '2023-10-24',
    items: ['2x Classic Cheeseburger', '1x Truffle Fries']
  }
];
