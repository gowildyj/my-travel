import type { Place } from "../../types/travel";
import { images } from "./images";

export const places: Place[] = [
    {
        id: 1,
        name: "차오양 거리",
        chinese: "朝阳街",
        category: "가볼 곳",
        image: images.city,
        description:
            "옌타이의 역사적인 거리. 골목을 둘러보고 카페에서 쉬어가기 좋은 여행 후보지입니다.",
    },
    {
        id: 2,
        name: "쒀청리",
        chinese: "所城里",
        category: "가볼 곳",
        image: images.city,
        description:
            "옌타이의 오래된 도시 문화를 느낄 수 있는 역사 문화 거리입니다.",
    },
    {
        id: 3,
        name: "젠빙",
        chinese: "煎饼",
        category: "먹거리",
        image: images.market,
        description:
            "중국식 크레페. 채식 주문 시 달걀, 소스와 속재료를 확인하세요.",
    },
    {
        id: 4,
        name: "중국 만두",
        chinese: "饺子",
        category: "먹거리",
        image: images.food,
        description:
            "다양한 소를 넣은 중국식 만두. 가족이 함께 여러 종류를 맛보기 좋습니다.",
    },
    {
        id: 5,
        name: "현지 카페",
        chinese: "咖啡馆",
        category: "식당 · 카페",
        image: images.cafe,
        description: "여행 중 잠시 쉬어갈 카페를 모아두는 공간입니다.",
    },
    {
        id: 6,
        name: "전통 시장",
        chinese: "市场",
        category: "쇼핑",
        image: images.shopping,
        description: "현지 먹거리와 기념품을 구경할 시장 후보입니다.",
    },
    {
        id: 7,
        name: "온천 · 찜질방",
        chinese: "温泉 · 洗浴中心",
        category: "가볼 곳",
        image: images.spa,
        description: "가족 모두 편하게 휴식할 수 있는 온천 시설을 찾아보세요.",
    },
];
