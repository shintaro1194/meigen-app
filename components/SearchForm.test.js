import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import SearchForm from "./SearchForm"

describe("SearchDorm", () => {
    test("検索フォームが表示される", () => {
        render(<SearchForm onSearch={() => { }} />);
        expect(screen.getByText("言葉を探す")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("キーワードを入力")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "検索" })).toBeInTheDocument();
    });

    test("キーワードを入力して検索するとonSearchが呼び出される", async () => {
        const user = userEvent.setup();
        const onSearch = jest.fn();
        render(<SearchForm onSearch={onSearch} />);
        await user.type(
            screen.getByPlaceholderText("キーワードを入力"),
            "きーわーど"
        );
        await user.click(screen.getByRole("button", { name: "検索" }));
        expect(onSearch).toHaveBeenCalledWith("きーわーど");
    });

    test("空欄で検索してもonSearchが呼ばれない", async () => {
        const user = userEvent.setup();
        const onSearch = jest.fn();
        render(<SearchForm onSearch={onSearch} />);
        await user.click(screen.getByRole("button", {name:"検索"}));
        expect(onSearch).not.toHaveBeenCalled();
    });

});