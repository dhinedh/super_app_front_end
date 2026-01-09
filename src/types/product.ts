import {ProductImage} from './image';
import {Category} from './category';
import {Review} from './review';

export interface Product {
  id: number;
  name: string;
  categories: Category[];
  originalPrice: number;
  offerPrice: number;
  discountPercentage: number;
  onSale: boolean;
  currency: string;
  ratingAverage: number;
  ratingCount: number;
  ratingsBreakdown: RatingsBreakdown;
  inStock: boolean;
  quantity: number;
  images: ProductImage[];
  description: string;
  uses: string[];
  directions: string[];
  safetyInfo: string[];
  manufacturerAddress: string;
  reviews: Review[];
  deliveryDate: string;
}

export interface RatingsBreakdown {
  '5': number;
  '4': number;
  '3': number;
  '2': number;
  '1': number;
}
