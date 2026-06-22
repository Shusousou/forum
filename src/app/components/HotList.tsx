import Link from 'next/link';
import { Book } from '../data/mockData';

type HotListProps = {
  books: Book[];
};

export default function HotList({ books }: HotListProps) {
  return (
    <aside className="hot-list">
      <div className="section-label">📚 书评热榜</div>
      <ul className="hot-list-grid">
        {books.map((book, index) => (
          <li key={book.id} className="hot-item">
            <Link href={`/book/${book.id}`}>
              <span className="hot-rank">{index + 1}</span>
              <span className="hot-name">{book.title}</span>
              <span className="hot-count">{book.total_reviews_count} 条书评</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
