import type { Restaurant } from "../../types/content";
import { images } from "./images";

export const restaurants: Restaurant[] = [
    {
        kind: "restaurants",
        id: 5,
        name: "현지 카페",
        localName: "咖啡馆",
        pronunciation: "Kāfēiguǎn",
        koreanReading: "카페이관",
        image: images.cafe,
        description: "여행 중 잠시 쉬어갈 카페 후보입니다.",
        recommendedMenu: ["따뜻한 커피", "차", "디저트"],
        foodIds: [],
        note: "매장이 정해지면 주소, 연락처, 메뉴판과 영업시간을 추가하세요.",
        sample: true,
    },
    {
        kind: "restaurants",
        id: 11,
        name: "산둥 요리 식당 후보",
        localName: "鲁菜馆",
        pronunciation: "Lǔcàiguǎn",
        koreanReading: "루차이관",
        description:
            "만두와 해산물, 채소 요리를 함께 주문할 수 있는 식당을 찾아보세요.",
        recommendedMenu: [
            "중국 만두",
            "파를 곁들인 해삼 요리",
            "마늘 볶음 채소",
        ],
        foodIds: [4, 8, 9],
        note: "특정 매장 정보는 확인 전입니다.",
        sample: true,
    },
];
