export type Page = "home" | "schedule" | "explore" | "manage";
export type Section =
    | "checklist"
    | "notes"
    | "reservations"
    | "expenses"
    | "shopping"
    | "phrases";

export type ChecklistItem = {
    id: string;
    text: string;
    owner: string;
    done: boolean;
};

export type Note = {
    id: string;
    owner: string;
    text: string;
};

export type Expense = {
    id: string;
    title: string;
    amount: number;
    currency: "KRW" | "CNY";
    owner?: string; // Present on older saved expenses.
    payment?: "card" | "cash";
    memo?: string;
};

export type Reservation = {
    id: string;
    title: string;
    detail: string;
    confirmed: boolean;
};
