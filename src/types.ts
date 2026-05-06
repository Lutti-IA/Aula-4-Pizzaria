export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'classicas' | 'especiais' | 'doces' | 'bebidas';
  image?: string;
  tags?: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}
