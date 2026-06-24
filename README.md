# 📚 Catálogo de Livros

Aplicação React + TypeScript para gerenciar um catálogo pessoal de livros, com integração à API [crudcrud.com](https://crudcrud.com).

## Funcionalidades

- **GET** — Lista todos os livros cadastrados
- **POST** — Adiciona um novo livro via formulário
- **DELETE** — Remove um livro da lista
- **PUT** — Alterna o status de leitura ("Lido" / "Não lido")

## Estrutura do projeto

```
src/
├── types/
│   └── index.ts          # Interfaces TypeScript (Book, BookPayload, Props...)
├── components/
│   ├── BookForm.tsx       # Formulário para adicionar livros
│   ├── BookList.tsx       # Lista de livros
│   └── BookItem.tsx       # Card individual de livro
├── App.tsx                # Componente raiz + lógica de API
├── App.css                # Estilos
└── main.tsx               # Entry point
```

## Como executar

### 1. Instale as dependências

```bash
npm install
```

### 2. Obtenha sua URL da API

Acesse [crudcrud.com](https://crudcrud.com) e copie seu endpoint único.  
Ele se parece com: `https://crudcrud.com/api/abc123xyz`

Sua URL para livros será: `https://crudcrud.com/api/abc123xyz/livros`

> ⚠️ O token gratuito expira em 24 horas e suporta até 100 requisições.

### 3. Configure a URL (opcional via .env)

Crie um arquivo `.env` na raiz do projeto:

```
VITE_API_URL=https://crudcrud.com/api/SEU_ID/livros
```

Ou cole a URL diretamente no campo da interface.

### 4. Execute o projeto

```bash
npm run dev
```

Acesse `http://localhost:5173`.

No campo "URL da Aplicação", coloque a URL da seguinte forma:

/crudapi/ID_Gerado_pelo_CrudCrud/livros

## Tipagem TypeScript

| Interface/Type      | Descrição                                  |
|---------------------|--------------------------------------------|
| `Book`              | Livro retornado pela API (com `_id`)       |
| `BookPayload`       | Dados enviados no POST/PUT (sem `_id`)     |
| `BookStatus`        | Union type: `'Lido' \| 'Não lido'`         |
| `BookListProps`     | Props do componente `BookList`             |
| `BookItemProps`     | Props do componente `BookItem`             |
| `BookFormProps`     | Props do componente `BookForm`             |
| `FormState`         | Estado interno do formulário               |
