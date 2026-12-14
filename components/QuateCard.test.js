import { render, screen } from "@testing-library/react"
import QuoteCard from "@/components/QuoteCard"


describe("QuoteCard", () => {
    test("名言と作者名が表示される", () =>{
        const testQuote = {
            quote: "継続は力なり",
            author: "作者A",
        };

        render(<QuoteCard quote={testQuote} />);
        expect(screen.getByText("継続は力なり")).toBeInTheDocument();
        expect(screen.getByText("— 作者A")).toBeInTheDocument();
    });
});