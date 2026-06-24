export type BookStatus = 'Lido' | 'Não lido';

export interface Book {
  _id: string;
  title: string;
  author: string;
  status: BookStatus;
}

export type BookPayload = Omit<Book, '_id'>;

export interface BookListProps {
  books: Book[];
  onDelete: (id: string) => Promise<void>;
  onToggleStatus: (id: string, currentStatus: BookStatus) => Promise<void>;
  loading: boolean;
  deletingId: string | null;
  togglingId: string | null;
}

export interface BookFormProps {
  onAdd: (payload: BookPayload) => Promise<void>;
  loading: boolean;
}

export interface BookItemProps {
  book: Book;
  onDelete: (id: string) => Promise<void>;
  onToggleStatus: (id: string, currentStatus: BookStatus) => Promise<void>;
  isDeleting: boolean;
  isToggling: boolean;
}

export interface BookFormProps {
  onAdd: (payload: BookPayload) => Promise<void>;
}

export interface FormState {
  title: string;
  author: string;
  status: BookStatus;
}