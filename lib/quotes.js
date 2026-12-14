export async function fetchRandomQuote() {
    const response = await fetch("https://apis-cloud.net/quotes/random");

    const data = await response.json();

    return {
        quote: data.text,
        author: data.author,
    };
}

export async function searchQuotes(keyword){
    const url = `https://apis-cloud.net/quotes/search?q=${encodeURIComponent(keyword)}`;
    const response = await fetch(url);

    if(!response.ok){
        throw new Error("名言の検索に失敗しました");
    }

    const result = await response.json();

    return result.data.map((item) => ({
        quote: item.text,
        author: item.author,
    }));
}