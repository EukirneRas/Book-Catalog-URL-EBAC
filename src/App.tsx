import React, { useState, useEffect, ChangeEvent } from 'react';
import axios from 'axios';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import { Book, BookPayload, BookStatus } from './types';
import './App.css';

const DEFAULT_API_URL = import.meta.env.VITE_API_URL ?? '';

const App: React.FC = () => {
  const [apiUrl, setApiUrl] = useState<string>(
    localStorage.getItem('book_api_url') ?? DEFAULT_API_URL
  );
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [formLoading, setFormLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  useEffect(() => {
    if (apiUrl) fetchBooks();
  }, [apiUrl]);

  const fetchBooks = async (): Promise<void> => {
    if (!apiUrl) return;
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<Book[]>(apiUrl);
      setBooks(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erro ao buscar livros: ${err.response?.data?.message ?? err.message}`);
      } else {
        setError('Erro inesperado ao buscar livros.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (payload: BookPayload): Promise<void> => {
    if (!apiUrl) { setError('Configure a URL da API antes de continuar.'); return; }
    setFormLoading(true);
    setError(null);
    try {
      const response = await axios.post<Book>(apiUrl, payload);
      setBooks((prev) => [...prev, response.data]);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erro ao adicionar livro: ${err.response?.data?.message ?? err.message}`);
      } else {
        setError('Erro inesperado ao adicionar livro.');
      }
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteBook = async (id: string): Promise<void> => {
    if (!apiUrl) return;
    setDeletingId(id);
    setError(null);
    try {
      await axios.delete(`${apiUrl}/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erro ao remover livro: ${err.response?.data?.message ?? err.message}`);
      } else {
        setError('Erro inesperado ao remover livro.');
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: BookStatus): Promise<void> => {
    if (!apiUrl) return;
    const book = books.find((b) => b._id === id);
    if (!book) return;

    const newStatus: BookStatus = currentStatus === 'Lido' ? 'Não lido' : 'Lido';
    const updatedBook: BookPayload = { title: book.title, author: book.author, status: newStatus };

    setTogglingId(id);
    setError(null);
    try {
      await axios.put(`${apiUrl}/${id}`, updatedBook);
      setBooks((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erro ao atualizar status: ${err.response?.data?.message ?? err.message}`);
      } else {
        setError('Erro inesperado ao atualizar status.');
      }
    } finally {
      setTogglingId(null);
    }
  };

  const handleApiUrlChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const url = e.target.value.trim();
    setApiUrl(url);
    localStorage.setItem('book_api_url', url);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Catálogo de livros</h1>
        <p>Gerencie sua biblioteca pessoal</p>
      </header>

      <main className="app-main">
        <section className="setup-section" aria-label="Configuração da API">
          <label htmlFor="api-url" className="setup-label">
            URL da API (crudcrud.com)
          </label>
          <input
            id="api-url"
            type="url"
            value={apiUrl}
            onChange={handleApiUrlChange}
            placeholder="https://crudcrud.com/api/NOVO_ID/livros"
            className="setup-input"
          />
          <p className="setup-hint">
            Obtenha seu endpoint gratuito em{' '}
            <a href="https://crudcrud.com" target="_blank" rel="noreferrer">
              crudcrud.com
            </a>{' '}
            e cole aqui. O token expira em 24h.
          </p>
        </section>

        {error && (
          <div className="error-banner" role="alert">
            ⚠️ {error}
          </div>
        )}

        <BookForm onAdd={handleAddBook} loading={formLoading} />

        <hr className="divider" />

        <div className="list-header">
          <h2>Minha biblioteca</h2>
          <button
            className="btn btn-refresh"
            onClick={fetchBooks}
            disabled={loading || !apiUrl}
            aria-label="Atualizar lista"
          >
            🔄 Atualizar
          </button>
        </div>

        <BookList
          books={books}
          onDelete={handleDeleteBook}
          onToggleStatus={handleToggleStatus}
          loading={loading}
          deletingId={deletingId}
          togglingId={togglingId}
        />
      </main>
    </div>
  );
};

export default App;
