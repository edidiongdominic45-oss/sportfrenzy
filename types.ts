
export type SportCategory = 'NFL' | 'NBA' | 'MLB' | 'NHL' | 'SOCCER' | 'UFC' | 'TENNIS';

export interface User {
  name: string;
  email: string;
  avatar: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: SportCategory;
  author: string;
  publishedAt: string;
  imageUrl: string;
  readTime: string;
  isTrending?: boolean;
}
