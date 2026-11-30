import type { Place } from "../../types/content";
import { images } from "./images";

export const places: Place[] = [
    {
        kind: "places",
        id: 1,
        name: "차오양 거리",
        localName: "朝阳街",
        category: "가볼 곳",
        image: images.city,
        address: "山东省烟台市芝罘区朝阳街",
        mapUrl: "https://uri.amap.com/search?keyword=烟台市芝罘区朝阳街",
        description:
            "옌타이의 역사적인 거리. 골목을 둘러보고 카페에서 쉬어가기 좋은 여행 후보지입니다.",
        note: "개별 상점 운영시간과 방문 동선을 출발 전에 확인하세요.",
        sample: true,
    },
    {
        kind: "places",
        id: 2,
        name: "쒀청리",
        localName: "所城里",
        category: "가볼 곳",
        image: images.city,
        address: "山东省烟台市芝罘区所城里",
        mapUrl: "https://uri.amap.com/search?keyword=烟台市芝罘区所城里",
        description:
            "옌타이의 오래된 도시 문화를 느낄 수 있는 역사 문화 거리입니다.",
        sample: true,
    },
    {
        kind: "places",
        id: 6,
        name: "전통 시장",
        localName: "市场",
        category: "쇼핑",
        image: images.shopping,
        description: "현지 먹거리와 기념품을 구경할 시장 후보입니다.",
        note: "방문할 시장을 정한 뒤 주소와 운영시간을 확인하세요.",
        sample: true,
    },
    {
        kind: "places",
        id: 7,
        name: "온천 · 찜질방",
        localName: "温泉 · 洗浴中心",
        category: "가볼 곳",
        image: images.spa,
        description: "가족 모두 편하게 휴식할 수 있는 온천 시설을 찾아보세요.",
        note: "시설 선택 후 입장료, 수건 제공 여부, 예약 조건을 확인하세요.",
        sample: true,
    },
];
