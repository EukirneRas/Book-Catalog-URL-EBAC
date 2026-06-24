import React from 'react';
import { BookItemProps } from '../types';

const BookItem: React.FC<BookItemProps> = ({
  book,
  onDelete,
  onToggleStatus,
  isDeleting,
  isToggling,
}) => {
  const handleDelete = async (): Promise<void> => {
    await onDelete(book._id);
  };

  const handleToggle = async (): Promise<void> => {
    await onToggleStatus(book._id, book.status);
  };

  return (
    <div className="book-item">
      <div className="book-icon">📖</div>

      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
      </div>

      <div className="book-actions">
        <span className={`badge ${book.status === 'Lido' ? 'badge-read' : 'badge-unread'}`}>
          {book.status}
        </span>

        <button
          className="btn btn-sm btn-toggle"
          onClick={handleToggle}
          disabled={isToggling || isDeleting}
          title="Alternar status de leitura"
          aria-label={`Marcar como ${book.status === 'Lido' ? 'Não lido' : 'Lido'}`}
        >
          {isToggling ? '⏳' : '🔄'}
        </button>

        <button
          className="btn btn-sm btn-danger"
          onClick={handleDelete}
          disabled={isDeleting || isToggling}
          title="Remover livro"
          aria-label={`Remover ${book.title}`}
        >
          {isDeleting ? '⏳' : '🗑️'}
        </button>
      </div>
    </div>
  );
};

export default BookItem;
