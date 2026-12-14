"use client"

import { useState } from "react";

export default function SearchForm({ onSearch }) {
    const [keyword, setKeyword] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!keyword.trim()){
            return;
        }

        onSearch(keyword);
    };
    
    
    return (
        <section className="search-section">
            <h2>言葉を探す</h2>
            <form className="search-box" onSubmit={handleSubmit}>
                <input type="text" placeholder="キーワードを入力" value={keyword} onChange={(event) => setKeyword(event.target.value)}></input>
                <button className="search-button">検索</button>
            </form>
        </section>
    );
}