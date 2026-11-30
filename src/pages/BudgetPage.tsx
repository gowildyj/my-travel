import { Trash2 } from "lucide-react";
import { useState } from "react";
import { useSaved } from "../hooks/useSaved";
import type { Expense } from "../types/travel";

export function BudgetPage({ member }: { member: string }) {
    const [draft, setDraft] = useState("");
    const [amount, setAmount] = useState("");
    const [currency, setCurrency] = useState<"KRW" | "CNY">("CNY");
    const [expenses, setExpenses] = useSaved<Expense[]>("mt:expenses", []);

    return (
        <>
            <div className="expense-summary">
                <span>원화 지출</span>
                <h2>
                    ₩
                    {expenses
                        .filter((item) => item.currency === "KRW")
                        .reduce((sum, item) => sum + item.amount, 0)
                        .toLocaleString("ko-KR")}
                </h2>
                <span>위안화 지출</span>
                <h2>
                    ¥
                    {expenses
                        .filter((item) => item.currency === "CNY")
                        .reduce((sum, item) => sum + item.amount, 0)
                        .toLocaleString("ko-KR")}
                </h2>
            </div>

            <form
                data-unsaved-draft={draft.length > 0 || amount.length > 0}
                className="expense-form"
                onSubmit={(event) => {
                    event.preventDefault();
                    const number = Number(amount);
                    if (
                        !draft.trim() ||
                        !Number.isFinite(number) ||
                        number <= 0
                    )
                        return;
                    setExpenses((old) => [
                        {
                            id: crypto.randomUUID(),
                            title: draft.trim(),
                            amount: number,
                            currency,
                            owner: member,
                        },
                        ...old,
                    ]);
                    setDraft("");
                    setAmount("");
                }}
            >
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="지출 내용"
                    aria-label="지출 내용"
                />
                <div className="add-row">
                    <select
                        aria-label="통화"
                        value={currency}
                        onChange={(event) =>
                            setCurrency(event.target.value as "KRW" | "CNY")
                        }
                    >
                        <option value="CNY">CNY ¥</option>
                        <option value="KRW">KRW ₩</option>
                    </select>
                    <input
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="금액"
                        aria-label="지출 금액"
                    />
                </div>
                <button
                    className="primary-button full"
                    disabled={!draft.trim() || Number(amount) <= 0}
                >
                    지출 등록
                </button>
            </form>

            <div className="editable-list">
                {expenses.map((item) => (
                    <div className="expense-row" key={item.id}>
                        <div>
                            <strong>{item.title}</strong>
                            <p>{item.owner}</p>
                        </div>
                        <strong>
                            {item.currency === "KRW" ? "₩" : "¥"}
                            {item.amount.toLocaleString("ko-KR")}
                        </strong>
                        <button
                            className="icon-button"
                            aria-label="지출 삭제"
                            onClick={() =>
                                setExpenses((old) =>
                                    old.filter((value) => value.id !== item.id),
                                )
                            }
                        >
                            <Trash2 size={17} />
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}
