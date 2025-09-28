export type BookType = {
  id: string;
  title: string;
  author: string;
  year: number;
  category: string;
};

export type BookState = {
  books: BookType[];
  loading: boolean;
  error: string | null;
};
