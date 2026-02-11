export interface Startup {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  image: string;
  pitch?: string;
  views: number;
  authorId: number;
  createdAt: string | Date;
  date?: string;
  author?: {
    id: number;
    firebaseUid: string;
    name: string;
    username: string;
    email: string;
    image: string;
    bio: string;
  };
}

export const MOCK_STARTUPS: Startup[] = [];
