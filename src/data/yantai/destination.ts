import type { GuideTopic } from "../../types/content";
import { images } from "./images";

export const destination = {
    name: "옌타이",
    localName: "烟台",
    image: images.hero,
    summary:
        "산둥반도의 바닷가 도시. 오래된 골목을 걷고, 바다를 바라보며 가족과 천천히 쉬어가기 좋아요.",
};

export const guideTopics: GuideTopic[] = [
    {
        id: "overview",
        title: "도시 개요",
        summary: "산둥반도의 해안 도시",
        image: images.city,
        paragraphs: [
            "옌타이는 중국 산둥반도 북쪽 해안에 자리합니다. 역사 거리와 바닷가 산책을 하루에 무리 없이 나눠 계획해 보세요.",
        ],
    },
    {
        id: "history",
        title: "역사",
        summary: "오래된 골목과 개항기의 흔적",
        paragraphs: [
            "쒀청리의 옛 골목과 옌타이산 주변의 개항기 건축을 함께 돌아보면 도시가 변해 온 모습을 느낄 수 있습니다.",
        ],
    },
    {
        id: "culture",
        title: "문화",
        summary: "골목 산책과 현지 생활",
        paragraphs: [
            "전통 거리와 시장에서는 가게마다 문 여는 시간이 다를 수 있습니다. 사람이나 매장 안을 찍기 전에는 허락을 구하세요.",
        ],
    },
    {
        id: "weather",
        title: "날씨",
        summary: "겨울 해안 바람과 출발 전 예보",
        needsVerification: true,
        paragraphs: [
            "겨울에는 해안 바람으로 체감온도가 낮아질 수 있습니다. 여행 직전에 기온, 바람, 강수 예보를 확인하고 실내 대안을 준비하세요.",
        ],
    },
    {
        id: "clothing",
        title: "옷차림",
        summary: "겹쳐 입기와 편한 신발",
        paragraphs: [
            "겨울 일정에는 방풍 겉옷과 목도리, 실내에서 벗기 편한 겹옷을 준비하세요. 젖은 길에서도 걷기 편한 신발이 좋습니다.",
        ],
    },
    {
        id: "entry",
        title: "입출국",
        summary: "여권과 체류 요건 확인",
        needsVerification: true,
        paragraphs: [
            "여권 유효기간과 비자·무비자 적용 여부는 여행일, 국적, 여권 종류에 따라 확인하세요. 항공사와 중국 대사관의 최신 안내를 확인한 뒤 왕복 항공권과 숙소 주소를 준비하세요.",
        ],
    },
    {
        id: "transport",
        title: "교통",
        summary: "공항 이동과 목적지 주소 저장",
        needsVerification: true,
        paragraphs: [
            "공항에서 숙소까지 이동 수단과 막차를 사전에 확인하세요. 택시를 이용한다면 숙소와 목적지의 중국어 주소를 저장해 두세요.",
        ],
    },
    {
        id: "payment",
        title: "결제",
        summary: "모바일 결제와 예비 수단",
        needsVerification: true,
        paragraphs: [
            "여행 전에 사용할 결제 앱의 해외 카드 등록과 본인 확인 절차를 점검하세요. 매장별 결제 수단이 다를 수 있으니 예비 카드와 소액 현금도 준비하세요.",
        ],
    },
    {
        id: "dining",
        title: "음식 문화",
        summary: "여러 접시를 가족과 함께",
        image: images.food,
        paragraphs: [
            "산둥 요리는 해산물과 밀가루 음식, 다양한 볶음 요리를 함께 맛보기 좋습니다. 매운 정도와 알레르기 유발 재료는 주문할 때 확인하세요.",
        ],
    },
    {
        id: "shopping",
        title: "쇼핑",
        summary: "시장과 기념품 고르기",
        image: images.shopping,
        paragraphs: [
            "시장에서는 가격이 개당인지 무게 기준인지 확인하세요. 식품 기념품은 한국 반입 규정과 포장 상태를 확인한 뒤 구매하세요.",
        ],
        needsVerification: true,
    },
    {
        id: "tips",
        title: "여행 팁",
        summary: "오프라인 주소와 여유 있는 동선",
        paragraphs: [
            "숙소 주소와 예약 내역을 화면 캡처로 갖고 다니세요. 가족이 잠시 떨어지면 만날 장소를 미리 정하고 하루에 한 번은 쉬는 시간을 두세요.",
        ],
    },
    {
        id: "emergency",
        title: "긴급 연락처",
        summary: "현지 긴급번호와 영사 지원",
        needsVerification: true,
        paragraphs: [
            "중국 현지 긴급번호는 경찰 110, 화재 119, 구급 120으로 안내됩니다. 출발 전 외교부 해외안전여행에서 관할 공관과 영사콜센터 최신 연락처를 확인해 저장하세요.",
        ],
    },
];
