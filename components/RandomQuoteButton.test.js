import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RandomQuoteButton from "./RandomQuoteButton";

describe("RandomQuoteButton", () => {
    test("ボタンが表示される", () => {
        render(<RandomQuoteButton onClick={() => {}} />);
        expect(screen.getByRole("button", {name: /新しい名言を表示/})).toBeInTheDocument();
    });

    test("ボタンをクリックすると関数が実行される", async () => {
        const mockClick = jest.fn();
        const user = userEvent.setup();

        render(<RandomQuoteButton onClick={mockClick} />);
        await user.click(screen.getByRole("button", {name: /新しい名言を表示/}));
        expect(mockClick).toHaveBeenCalledTimes(1);
    });
});