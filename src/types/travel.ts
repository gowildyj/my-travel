export type Page = "home" | "schedule" | "explore" | "manage";
export type Section =
    | "checklist"
    | "notes"
    | "reservations"
    | "expenses"
    | "shopping"
    | "phrases";

export type Place = {
    id: number;
    name: string;
    chinese: string;
    category: string;
    image: string;
    description: string;
};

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
    owner: string;
};

export type Reservation = {
    id: string;
    title: string;
    detail: string;
    confirmed: boolean;
};
