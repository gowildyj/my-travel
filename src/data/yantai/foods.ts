import type { Food } from "../../types/content";
import { images } from "./images";

export const foods: Food[] = [
    {
        kind: "foods",
        id: 3,
        name: "젠빙",
        localName: "煎饼",
        pronunciation: "Jiānbǐng",
        image: images.market,
        description:
            "얇게 부친 반죽에 속재료를 넣어 접어 먹는 중국식 크레페입니다.",
        ingredients: ["곡물 반죽", "달걀", "파", "소스"],
        flavor: "바삭한 속과 부드러운 반죽, 짭짤한 소스가 어울립니다.",
        orderPhraseIds: ["one-serving", "less-spicy"],
    },
    {
        kind: "foods",
        id: 4,
        name: "중국 만두",
        localName: "饺子",
        pronunciation: "Jiǎozi",
        image: images.food,
        description:
            "다양한 소를 넣은 중국식 만두. 가족이 함께 여러 종류를 맛보기 좋습니다.",
        ingredients: ["밀가루 피", "고기·채소 또는 해산물 소"],
        flavor: "소에 따라 담백하거나 육즙이 풍부합니다.",
        orderPhraseIds: ["filling", "one-serving"],
    },
    {
        kind: "foods",
        id: 8,
        name: "파를 곁들인 해삼 요리",
        localName: "葱烧海参",
        pronunciation: "Cōng shāo hǎishēn",
        description: "파와 해삼을 소스에 조려 내는 산둥 요리입니다.",
        ingredients: ["해삼", "대파", "간장 소스"],
        flavor: "부드럽고 탄력 있는 해삼에 파 향과 감칠맛이 납니다.",
        orderPhraseIds: ["recommend", "one-serving"],
    },
    {
        kind: "foods",
        id: 9,
        name: "마늘 볶음 채소",
        localName: "蒜蓉青菜",
        pronunciation: "Suànróng qīngcài",
        description: "제철 잎채소를 잘게 다진 마늘과 함께 볶습니다.",
        ingredients: ["잎채소", "마늘"],
        flavor: "마늘 향이 가볍고 잎채소의 아삭함이 남습니다.",
        orderPhraseIds: ["one-serving"],
    },
    {
        kind: "foods",
        id: 10,
        name: "탕후루",
        localName: "糖葫芦",
        pronunciation: "Tánghúlu",
        description: "산사나 과일을 꼬치에 끼우고 설탕을 입힌 간식입니다.",
        ingredients: ["산사 또는 과일", "설탕"],
        flavor: "바삭한 설탕 코팅과 새콤한 과일이 어울립니다.",
        orderPhraseIds: ["how-much"],
    },
];
