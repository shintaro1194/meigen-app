export default function QuoteCard({ quote }) {
  return (
    <section className="quote-section">
      <p className="quote-text">
        {quote.quote}
      </p>

      <p className="quote-author">
        — {quote.author}
      </p>
    </section>
  );
}