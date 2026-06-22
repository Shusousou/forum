'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Book } from '../data/mockData';

type SearchBarProps = {
  books: Book[];
};

export default function SearchBar({ books }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = query.trim().toLowerCase();
    const match = books.find(
      (book) =>
        book.title.toLowerCase().includes(target) || book.author.toLowerCase().includes(target),
    );
    if (match) {
      router.push(`/book/${match.id}`);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜索书名或作者，快速进入书评聚合页"
        aria-label="搜索书名或作者"
      />
      <button type="submit">搜索</button>
    </form>
  );
}
