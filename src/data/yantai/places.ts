import type { Place } from "../../types/content";
import { images } from "./images";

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
        image: `${import.meta.env.BASE_URL}images/yantai-former-british-consulate.jpg`,
        imageCredit: {
            caption:
                "옌타이의 옛 영국 영사관. 개항기 건축 참고 사진 · Chris Huang · CC BY 2.0",
            url: "https://commons.wikimedia.org/wiki/File:Old_British_embassy_in_Yantai.jpg",
            licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        },
        address: "山东省烟台市芝罘区朝阳街",
        area: "산둥성 옌타이시 즈푸구 · 즈푸셴징(芝罘仙境) 일대",
        hours: "거리 상점은 매장별로 다름. 차오양 기억관 09:00–19:00 (2026년 12월 1일부터 적용된 겨울 공지)",
        admission: "차오양 기억관과 개별 시설의 요금은 방문 전 확인",
        mapUrl: "https://uri.amap.com/search?keyword=烟台市芝罘区朝阳街",
        description:
            "옌타이시가 쒀청리와 함께 관리하는 역사문화거리입니다. 개항기 건축의 흔적을 보며 골목을 걷고, 카페에서 쉬거나 차오양 기억관을 들러보세요.",
        visitTip:
            "기억관을 먼저 둘러본 뒤 골목을 산책하면 겨울에 실내에서 쉬어가기 좋아요. 기억관 공지와 가게별 운영시간을 방문 전에 확인하세요.",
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
        name: "쒀청리",
        localName: "所城里",
        pronunciation: "Suǒchénglǐ",
        koreanReading: "쒀청리",
        category: "가볼 곳",
        image: images.city,
        address: "山东省烟台市芝罘区所城里",
        mapUrl: "https://uri.amap.com/search?keyword=烟台市芝罘区所城里",
        description:
            "차오양 거리와 함께 옌타이시의 역사문화거리로 관리되는 옛 도심 골목입니다.",
        area: "산둥성 옌타이시 즈푸구 · 즈푸셴징(芝罘仙境) 일대",
        hours: "개별 상점 및 시설마다 다름",
        visitTip:
            "차오양 거리와 같은 날 묶어 둘러보고, 방문할 상점이 있다면 운영시간을 따로 확인하세요.",
        sources: [yantaiTourismPlan],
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
