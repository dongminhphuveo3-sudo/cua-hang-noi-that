
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  tag?: string;
  material?: string;
  color?: string;
  rating?: number;
  reviewsCount?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  date: string;
  rating: number;
  title: string;
  content: string;
  verified: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}
