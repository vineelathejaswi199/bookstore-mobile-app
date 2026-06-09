export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  coverImage: string;
  category: string;
  isbn: string;
  pages: number;
  language: string;
  publisher: string;
  publishDate: string;
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  BookDetail: { bookId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Browse: undefined;
  Cart: undefined;
  Profile: undefined;
};

// Made with Bob
