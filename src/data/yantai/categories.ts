import { Coffee, MapPin, ShoppingBag, Utensils } from "lucide-react";
import { images } from "./images";

export const categories = [
    {
        title: "가볼 만한 곳",
        subtitle: "도시의 새로운 발견",
        filter: "가볼 곳",
        image: images.city,
        icon: MapPin,
    },
    {
        title: "현지 먹거리",
        subtitle: "여행의 맛을 찾아서",
        filter: "먹거리",
        image: images.food,
        icon: Utensils,
    },
    {
        title: "식당과 카페",
        subtitle: "맛있는 휴식 시간",
        filter: "식당 · 카페",
        image: images.cafe,
        icon: Coffee,
    },
    {
        title: "쇼핑과 기념품",
        subtitle: "여행의 작은 추억",
        filter: "쇼핑",
        image: images.shopping,
        icon: ShoppingBag,
    },
];
