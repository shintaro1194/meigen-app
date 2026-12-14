export default function RandomQuoteButton({ onClick }) {
  return (
    <button className="random-button" onClick={onClick}>
      <span>新しい名言を表示</span>
      <span>↻</span>
    </button>
  );
}