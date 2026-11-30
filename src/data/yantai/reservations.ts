import type { Reservation } from "../../types/travel";

export const initialReservations: Reservation[] = [
    {
        id: "flight",
        title: "항공권",
        detail: "인천 ↔ 옌타이 · 성인 4명",
        confirmed: false,
    },
    { id: "hotel", title: "호텔", detail: "", confirmed: false },
    { id: "lounge", title: "공항 VIP 라운지", detail: "", confirmed: true },
    { id: "insurance", title: "여행자보험", detail: "", confirmed: false },
    {
        id: "spa",
        title: "온천",
        detail: "시설 및 이용 시간 미정",
        confirmed: false,
    },
];

type ReservationGroup = {
    title: string;
    fields: Array<[label: string, value: string]>;
};

export const reservationPlans: Record<
    string,
    { summary: string; groups: ReservationGroup[] }
> = {
    flight: {
        summary:
            "중국동방항공 · 1/25 인천 출발 오전 11시대 · 1/28 옌타이 출발 18:10 예상",
        groups: [
            {
                title: "가는 편 · 2027년 1월 25일",
                fields: [
                    ["항공사", "중국동방항공"],
                    [
                        "출발",
                        "인천국제공항 (ICN) · 오전 11시대, 정확한 시각 확인 필요",
                    ],
                    [
                        "도착",
                        "옌타이 펑라이국제공항 (YNT) · 도착 시각 확인 필요",
                    ],
                    ["편명", "항공권에서 확인"],
                    ["출발·도착 터미널", "항공권 또는 공항 안내에서 확인"],
                    ["좌석", "좌석 배정 확인 필요"],
                    ["수하물", "위탁·기내 허용량 확인 필요"],
                ],
            },
            {
                title: "돌아오는 편 · 2027년 1월 28일",
                fields: [
                    ["항공사", "중국동방항공"],
                    [
                        "출발",
                        "옌타이 펑라이국제공항 (YNT) · 18:10 예상, 확인 필요",
                    ],
                    ["도착", "인천국제공항 (ICN) · 도착 시각 확인 필요"],
                    ["편명", "항공권에서 확인"],
                    ["출발·도착 터미널", "항공권 또는 공항 안내에서 확인"],
                    ["좌석", "좌석 배정 확인 필요"],
                    ["수하물", "위탁·기내 허용량 확인 필요"],
                ],
            },
        ],
    },
    hotel: {
        summary: "풀만 옌타이 · 1/25–1/28 (3박) · 슈페리어 트윈룸 2개",
        groups: [
            {
                title: "숙박 정보",
                fields: [
                    ["호텔", "풀만 옌타이"],
                    ["체크인", "2027년 1월 25일 · 가능 시각 확인 필요"],
                    ["체크아웃", "2027년 1월 28일 · 마감 시각 확인 필요"],
                    ["객실", "슈페리어 트윈룸 2개"],
                    ["조식·예약 조건", "예약 확인서에서 확인"],
                ],
            },
        ],
    },
    lounge: {
        summary: "1/28 귀국편 · 옌타이 공항 VIP 라운지",
        groups: [
            {
                title: "라운지 이용",
                fields: [
                    ["이용일", "2027년 1월 28일 · 귀국편 탑승 전"],
                    ["공항", "옌타이 펑라이국제공항 (YNT)"],
                    [
                        "라운지·운영시간",
                        "예약 확인서에서 명칭, 위치, 운영시간 확인",
                    ],
                    ["입장", "예약 확인서에서 인원과 입장 조건 확인"],
                ],
            },
        ],
    },
    insurance: {
        summary: "여행 기간 1/25–1/28 · 가입 정보 확인 필요",
        groups: [
            {
                title: "가입 정보",
                fields: [
                    ["여행 기간", "2027년 1월 25일–28일"],
                    ["보험사·증권번호", "가입 후 확인"],
                    ["보장 기간·항목", "보험 증권에서 확인"],
                    [
                        "긴급 연락처",
                        "보험사 해외 지원 번호를 메모에 남겨 두세요.",
                    ],
                ],
            },
        ],
    },
    spa: {
        summary: "시설 및 이용 시간 확인 필요",
        groups: [],
    },
};
