"use client"

import { useState } from "react"
import { fetchRandomQuote, searchQuotes } from "@/lib/quotes";
import QuoteCard from "@/components/QuoteCard";
import RandomQuoteButton from "@/components/RandomQuoteButton";
import SearchForm from "@/components/SearchForm";

export default function Home() {
  const [currentQuote, setCurrentQuote] = useState({
    quote: "ボタンを押して名言を取得してください",
    author: "",
  });

  const changeQuote = async () => {
    const data = await fetchRandomQuote();
    setCurrentQuote(data);
  };

  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = async (keyword) => {
    try {
      const results = await searchQuotes(keyword);
      setSearchResults(results);
    } catch (error) {
      console.error(error);
      alert("検索に失敗しました ");
    }
  };


  return (
    <main className="main">
      <header className="header">
        <p className="logo">名言app</p>
      </header>

      <QuoteCard quote={currentQuote} />

      <SearchForm onSearch={handleSearch} />
        
        <section className="result-section">
          <h2>検索結果</h2>
          {searchResults.length === 0 ? (
            <p>該当する名言はありません</p>
          ) : (
            searchResults.map((item, index) => (
              <div className="result-item" key={index}>
                <p>{item.quote}</p>
                <p>- {item.author}</p>
              </div>
            ))
          )}
        </section>

      <RandomQuoteButton onClick={changeQuote} />

    </main>
  );
}