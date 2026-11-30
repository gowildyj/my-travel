import { Coffee, MapPin, ShoppingBag, Utensils } from "lucide-react";
const thumbnail = (name: string) => `${import.meta.env.BASE_URL}images/explore-${name}.webp`;

export const categories = [
    {
        title: "가볼 만한 곳",
        filter: "가볼 곳",
        image: thumbnail("city"),
        icon: MapPin,
    },
    {
        title: "현지 먹거리",
        filter: "먹거리",
        image: thumbnail("food"),
        icon: Utensils,
    },
    {
        title: "식당과 카페",
        filter: "식당 · 카페",
        image: thumbnail("cafe"),
        icon: Coffee,
    },
    {
        title: "쇼핑과 기념품",
        filter: "쇼핑",
        image: thumbnail("shopping"),
        icon: ShoppingBag,
    },
];
