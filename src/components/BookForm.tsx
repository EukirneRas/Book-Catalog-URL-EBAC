import React, { useState, ChangeEvent, FormEvent } from 'react';
import { BookFormProps, BookPayload, BookStatus, FormState } from '../types';

const INITIAL_FORM: FormState = {
  title: '',
  author: '',
  status: 'Não lido',
};

const BookForm: React.FC<BookFormProps> = ({ onAdd, loading }) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [validationError, setValidationError] = useState<string | null>(null);

 const handleTextChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setValidationError(null);
  };

 const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setForm((prev) => ({ ...prev, status: e.target.value as BookStatus }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (!form.title.trim() || !form.author.trim()) {
      setValidationError('Preencha o título e o autor do livro.');
      return;
    }

    const payload: BookPayload = {
      title: form.title.trim(),
      author: form.author.trim(),
      status: form.status,
    };

    await onAdd(payload);
    setForm(INITIAL_FORM);
    setValidationError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="book-form" noValidate>
      <h2>Adicionar livro</h2>

      {validationError && (
        <p className="form-error" role="alert">
          {validationError}
        </p>
      )}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="title">Título *</label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleTextChange}
            placeholder="Ex: Dom Casmurro"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Autor *</label>
          <input
            id="author"
            name="author"
            type="text"
            value={form.author}
            onChange={handleTextChange}
            placeholder="Ex: Machado de Assis"
            disabled={loading}
            required
          />
        </div>
      </div>

      <div className="form-row form-row-bottom">
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleStatusChange}
            disabled={loading}
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </div>

        <div className="form-group form-submit">
          <button type="submit" className="btn btn-primary" disabled={loading}>
             {loading ? 'Salvando...' : '+ Adicionar livro'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default BookForm;
