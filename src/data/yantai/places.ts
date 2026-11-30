import type { Place } from "../../types/content";
import { images } from "./images";

const localPhoto = (file: string) =>
    `${import.meta.env.BASE_URL}images/${file}`;

const amap = (address: string) =>
    `https://uri.amap.com/search?${new URLSearchParams({ keyword: address, city: "烟台", callnative: "1" })}`;

const yantaiTourismPlan = {
    title: "옌타이시 문화관광 발전 계획",
    url: "https://www.yantai.gov.cn/col/col99960/art/2026/art_2766512a55ab4a3082d47f1bfb23d210.html",
};

export const places: Place[] = [
    {
        kind: "places",
        id: 1,
        name: "차오양 거리",
        localName: "朝阳街",
        pronunciation: "Cháoyáng Jiē",
        koreanReading: "차오양제",
        category: "가볼 곳",
        image: localPhoto("yantai-former-british-consulate.jpg"),
        imageCredit: {
            caption: "옌타이산 일대의 옛 영국 영사관",
            url: "https://commons.wikimedia.org/wiki/File:Old_British_embassy_in_Yantai.jpg",
            licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        },
        address: "山东省烟台市芝罘区朝阳街",
        area: "산둥성 옌타이시 즈푸구 · 즈푸셴징(芝罘仙境) 일대",
        hours: "거리 상점은 매장별로 다름. 차오양 기억관 09:00–19:00 (2026년 12월 1일부터 적용된 겨울 공지)",
        admission: "차오양 기억관과 개별 시설의 요금은 방문 전 확인",
        mapUrl: amap("烟台市芝罘区朝阳街"),
        description:
            "옌타이시가 소청리와 함께 관리하는 역사문화거리입니다. 개항기 건축의 흔적을 보며 골목을 걷고, 카페에서 쉬거나 차오양 기억관을 들러보세요.",
        visitTip:
            "기억관을 먼저 둘러본 뒤 골목을 산책하면 겨울에 실내에서 쉬어가기 좋아요. 기억관 공지와 가게별 운영시간을 방문 전에 확인하세요.",
        highlights: [
            {
                title: "옛 개항장의 거리 풍경",
                text: "옌타이는 1861년 개항했습니다. 차오양 거리에서는 상점 간판만 보지 말고 건물 위층의 창과 벽돌 장식도 올려다보세요. 주변의 옌타이산 영사관 건축과 함께 보면 개항기 항구의 분위기가 더 잘 느껴집니다.",
            },
            {
                title: "차오양 기억관 · 朝阳记忆馆",
                text: "골목 산책 전에 들러 옛 차오양 거리의 모습을 살펴보기 좋은 실내 정류장입니다. 중국 지도 앱에서 朝阳记忆馆을 검색하세요.",
            },
            {
                title: "옌타이산 등대까지 이어 걷기",
                text: "시간이 남으면 옌타이산(烟台山) 쪽으로 걸어가 보세요. 영사관 건축과 봉화대·등대가 남아 있어 시내 골목과 항구 풍경을 한 번에 볼 수 있습니다.",
                image: localPhoto("yantai-lighthouse.jpg"),
                caption: "차오양 거리 인근 옌타이산 봉화대와 등대",
            },
        ],
        sources: [
            {
                title: "옌타이시 · 차오양 기억관 겨울 운영시간 공지",
                url: "https://www.yantai.gov.cn/col/col11748/art/2026/art_1390c7b6e9f64086a492beb689a18ffb.html",
            },
            yantaiTourismPlan,
        ],
    },
    {
        kind: "places",
        id: 2,
        name: "소청리",
        localName: "所城里",
        pronunciation: "Suǒchénglǐ",
        koreanReading: "쒀청리",
        category: "가볼 곳",
        address: "山东省烟台市芝罘区所城里",
        mapUrl: amap("烟台市芝罘区所城里"),
        description:
            "차오양 거리와 함께 옌타이시의 역사문화거리로 관리되는 옛 도심 골목입니다.",
        area: "산둥성 옌타이시 즈푸구 · 즈푸셴징(芝罘仙境) 일대",
        hours: "개별 상점 및 시설마다 다름",
        visitTip:
            "차오양 거리와 같은 날 묶어 둘러보고, 방문할 상점이 있다면 운영시간을 따로 확인하세요.",
        highlights: [
            {
                title: "옌타이의 오래된 성곽 마을",
                text: "소청리의 뿌리는 명나라가 1398년에 세운 기산소성(奇山所城)입니다. 차오양 거리가 개항기 항구를 떠올리게 한다면, 이곳에서는 그보다 앞선 옌타이의 주거 골목을 볼 수 있습니다.",
            },
            {
                title: "십자형 골목과 사합원",
                text: "큰길이 교차하는 지점에서 네 방향 골목을 살펴보세요. 옛 주거 구역의 십자형 길과 마당을 둘러싼 사합원 배치가 이 동네의 특징입니다. 공개된 골목과 안내가 있는 공간 위주로 둘러보세요.",
            },
            {
                title: "시간이 남으면 푸젠회관",
                text: "인근 푸젠회관(福建会馆)에는 옌타이 민속박물관이 있습니다. 소청리 주거 골목과 달리 장식적인 지붕과 조각이 눈에 띕니다. 지도에서 烟台民俗博物馆을 검색하고 당일 개관을 확인하세요.",
                image: localPhoto("yantai-guild-hall.jpg"),
                caption: "소청리 인근 푸젠회관 · 옌타이 민속박물관",
            },
        ],
        sources: [
            yantaiTourismPlan,
            {
                title: "기산소성의 역사와 주거 배치",
                url: "https://zh.wikipedia.org/wiki/奇山所城",
            },
            {
                title: "옌타이 민속박물관",
                url: "https://zh.wikipedia.org/wiki/烟台民俗博物馆",
            },
        ],
    },
    {
        kind: "places",
        id: 6,
        name: "전통 시장",
        localName: "市场",
        pronunciation: "Shìchǎng",
        koreanReading: "스창",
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
        pronunciation: "Wēnquán · Xǐyù Zhōngxīn",
        koreanReading: "원취안 · 시위 중신",
        category: "가볼 곳",
        image: images.spa,
        description: "가족 모두 편하게 휴식할 수 있는 온천 시설을 찾아보세요.",
        note: "시설 선택 후 입장료, 수건 제공 여부, 예약 조건을 확인하세요.",
        sample: true,
    },
];
