import React from 'react';
import { BookListProps } from '../types';
import BookItem from './BookItem';

const BookList: React.FC<BookListProps> = ({
  books,
  onDelete,
  onToggleStatus,
  loading,
  deletingId,
  togglingId,
}) => {
  if (loading) {
    return (
      <div className="loading-state" role="status" aria-live="polite">
        <p>Carregando livros...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>📚 Nenhum livro cadastrado. Adicione um acima!</p>
      </div>
    );
  }

  const totalLidos = books.filter((b) => b.status === 'Lido').length;

  return (
    <section aria-label="Lista de livros">
      <div className="list-summary">
        <span>{books.length} livro(s) no total</span>
        <span>{totalLidos} lido(s) · {books.length - totalLidos} não lido(s)</span>
      </div>

      <ul className="book-list" role="list">
        {books.map((book) => (
          <li key={book._id} role="listitem">
            <BookItem
              book={book}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
              isDeleting={deletingId === book._id}
              isToggling={togglingId === book._id}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BookList;
