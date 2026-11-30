import type { ContentLink } from "../../types/content";
import { images } from "./images";

type ItineraryEvent = {
    time: string;
    title: string;
    desc: string;
    image?: string;
    destination?: ContentLink;
};

type ItineraryDay = {
    title: string;
    image: string;
    events: ItineraryEvent[];
};

export const days: ItineraryDay[] = [
    {
        title: "옌타이 도착",
        image: images.airport,
        events: [
            {
                time: "오전",
                title: "인천공항 출발",
                desc: "항공편 미정",
                image: images.airport,
            },
            {
                time: "오후",
                title: "호텔 체크인",
                desc: "즈푸구 시내 숙소",
                image: images.city,
            },
            {
                time: "저녁",
                title: "현지 음식 맛보기",
                desc: "가족과 함께하는 첫 식사",
                image: images.food,
            },
        ],
    },
    {
        title: "시내 탐방",
        image: images.city,
        events: [
            {
                time: "아침",
                title: "지엔빙과 두유",
                desc: "중국식 아침 식사",
                image: images.food,
            },
            {
                time: "오전",
                title: "차오양 거리",
                destination: { kind: "places", id: 1 },
                desc: "朝阳街 · 거리 구경",
                image: images.city,
            },
            {
                time: "오후",
                title: "카페에서 휴식",
                destination: { kind: "restaurants", id: 5 },
                desc: "커피와 디저트",
                image: images.cafe,
            },
            {
                time: "저녁",
                title: "산둥 요리",
                destination: { kind: "restaurants", id: 11 },
                desc: "현지 식당에서 저녁 식사",
                image: images.food,
            },
        ],
    },
    {
        title: "온천과 휴식",
        image: images.spa,
        events: [
            {
                time: "아침",
                title: "여유로운 아침",
                desc: "호텔 주변에서 식사",
                image: images.cafe,
            },
            {
                time: "오후",
                title: "온천과 찜질방",
                destination: { kind: "places", id: 7 },
                desc: "시설 및 예약 미정",
                image: images.spa,
            },
            {
                time: "저녁",
                title: "가족 저녁 식사",
                desc: "먹고 싶은 메뉴 고르기",
                image: images.food,
            },
        ],
    },
    {
        title: "쇼핑 · 귀국",
        image: images.shopping,
        events: [
            {
                time: "오전",
                title: "시장과 기념품 쇼핑",
                destination: { kind: "places", id: 6 },
                desc: "여행의 마지막 쇼핑",
                image: images.shopping,
            },
            {
                time: "오후",
                title: "호텔 체크아웃 및 공항 이동",
                desc: "항공편에 맞춰 조정",
                image: images.airport,
            },
        ],
    },
];
