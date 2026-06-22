import { Book } from '../data/mockData';

type QuoteCarouselProps = {
  book: Book;
};

export default function QuoteCarousel({ book }: QuoteCarouselProps) {
  return (
    <section className="quote-carousel">
      <div className="section-label">✨ 精彩句子卡片</div>
      <div className="quote-scroll">
        {book.famous_sentences.map((text, index) => (
          <article key={index} className="quote-card">
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
