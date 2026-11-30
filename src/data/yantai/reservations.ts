import type { Reservation } from "../../types/travel";

export const initialReservations: Reservation[] = [
    {
        id: "flight",
        title: "항공권",
        detail: "인천 ↔ 옌타이 · 성인 4명",
        confirmed: false,
    },
    {
        id: "hotel",
        title: "호텔",
        detail: "3박 · 숙소 미정",
        confirmed: false,
    },
    {
        id: "spa",
        title: "온천",
        detail: "시설 및 이용 시간 미정",
        confirmed: false,
    },
];
