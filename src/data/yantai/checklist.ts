import { members } from "../members";
import type { ChecklistItem } from "../../types/travel";

export const initialChecklist: ChecklistItem[] = [
    { id: "1", text: "항공권 예약", owner: "공통", done: false },
    { id: "2", text: "호텔 예약", owner: "공통", done: false },
    { id: "3", text: "여행자보험 가입", owner: "공통", done: false },
    { id: "4", text: "알리페이 설정", owner: "공통", done: false },
    { id: "5", text: "여권 확인", owner: "공통", done: false },
    ...members.flatMap((member) =>
        ["겨울 외투", "개인 상비약", "충전기", "수영복"].map((text, index) => ({
            id: `${member.name}-${index}`,
            text,
            owner: member.name,
            done: false,
        })),
    ),
];
