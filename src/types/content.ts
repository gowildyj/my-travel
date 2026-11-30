type ContentIdentity = {
    id: number;
    name: string;
    localName: string;
    pronunciation?: string;
    koreanReading?: string;
    image?: string;
    description: string;
    sample?: boolean;
    imageCredit?: { caption: string; url: string; licenseUrl: string };
};

type VisitInformation = {
    address?: string;
    phone?: string;
    hours?: string;
    area?: string;
    visitTip?: string;
    sources?: { title: string; url: string }[];
    mapUrl?: string;
    note?: string;
};

export type Place = ContentIdentity &
    VisitInformation & {
        kind: "places";
        category: "가볼 곳" | "쇼핑";
        admission?: string;
        highlights?: {
            title: string;
            text: string;
            image?: string;
            caption?: string;
        }[];
    };

export type Food = ContentIdentity & {
    kind: "foods";
    pronunciation: string;
    ingredients: string[];
    flavor: string;
    price?: string;
    orderPhraseIds: string[];
};

export type Restaurant = ContentIdentity &
    VisitInformation & {
        kind: "restaurants";
        recommendedMenu: string[];
        foodIds: number[];
        menuImage?: string;
    };

export type TravelContent = Place | Food | Restaurant;
export type ContentLink = {
    kind: TravelContent["kind"];
    id: number;
};

export type TravelPhrase = {
    id: string;
    category: string;
    translation: string;
    text: string;
    pronunciation: string;
    keywords: string[];
};

export type Phrasebook = {
    languageTag: string;
    languageName: string;
    phrases: TravelPhrase[];
};

export type GuideTopic = {
    id: string;
    title: string;
    summary: string;
    paragraphs: string[];
    image?: string;
    needsVerification?: boolean;
};
