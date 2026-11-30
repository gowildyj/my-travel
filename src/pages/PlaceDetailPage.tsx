import { Heart, MapPin } from "lucide-react";
import { CopyButton } from "../components/common/CopyButton";
import { Photo } from "../components/common/Photo";
import { DetailLayout } from "../components/layout/DetailLayout";
import { contentCategory } from "../data/yantai/catalog";
import type {
    Food,
    Phrasebook,
    TravelContent,
    TravelPhrase,
} from "../types/content";

type ContentDetailProps = {
    item: TravelContent;
    favorite: boolean;
    book: Phrasebook;
    foods: Food[];
    toggleFavorite: (id: number) => void;
    copy: (text: string) => void;
    onFood: (food: Food) => void;
    onPhrase: (phrase: TravelPhrase) => void;
    onClose: () => void;
};

export function PlaceDetailPage({
    item,
    favorite,
    book,
    foods,
    toggleFavorite,
    copy,
    onFood,
    onPhrase,
    onClose,
}: ContentDetailProps) {
    const visit = item.kind === "foods" ? undefined : item;
    const facts = [
        { label: "지역", value: visit?.area },
        { label: "주소", value: visit?.address, copyable: true },
        { label: "전화번호", value: visit?.phone, copyable: true },
        { label: "운영시간", value: visit?.hours },
        {
            label: "입장료",
            value: item.kind === "places" ? item.admission : undefined,
        },
        {
            label: "주요 식재료",
            value:
                item.kind === "foods" ? item.ingredients.join(", ") : undefined,
        },
        {
            label: "맛의 특징",
            value: item.kind === "foods" ? item.flavor : undefined,
        },
        {
            label: "가격",
            value:
                item.kind === "foods"
                    ? (item.price ?? "매장에서 확인")
                    : undefined,
        },
    ];
    const orderPhrases =
        item.kind === "foods"
            ? item.orderPhraseIds.flatMap((id) =>
                  book.phrases.filter((phrase) => phrase.id === id),
              )
            : [];

    return (
        <DetailLayout title={item.name} image={item.image} onClose={onClose}>
            <span className="section-kicker">{contentCategory(item)}</span>
            <div className="section-heading content-title">
                <h2>{item.name}</h2>
                <button
                    className={`icon-button ${favorite ? "liked" : ""}`}
                    aria-label="즐겨찾기"
                    aria-pressed={favorite}
                    onClick={() => toggleFavorite(item.id)}
                >
                    <Heart
                        size={24}
                        fill={favorite ? "currentColor" : "none"}
                    />
                </button>
            </div>
            <div className="content-local-name">
                <strong lang={book.languageTag}>{item.localName}</strong>
            </div>
            {(item.pronunciation || item.koreanReading) && (
                <div className="content-pronunciation">
                    {item.pronunciation && <span>{item.pronunciation}</span>}
                    {item.koreanReading && (
                        <span>한글로 읽기 · {item.koreanReading}</span>
                    )}
                </div>
            )}
            <p>{item.description}</p>
            {item.sample && (
                <p className="muted">샘플 정보 · 실제 방문 전에 확인하세요.</p>
            )}
            <dl className="detail-facts">
                {facts.map(
                    ({ label, value, copyable }) =>
                        value && (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>
                                    <span>{value}</span>
                                    {copyable && (
                                        <CopyButton
                                            label={`${label} 복사`}
                                            onCopy={() => copy(value)}
                                        />
                                    )}
                                </dd>
                            </div>
                        ),
                )}
            </dl>
            {visit?.mapUrl && (
                <a
                    className="text-link map-link"
                    href={visit.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                >
                    <MapPin size={20} /> 지도에서 보기
                </a>
            )}
            {visit?.note && (
                <p>
                    <strong>메모</strong> · {visit.note}
                </p>
            )}
            {item.kind === "restaurants" && (
                <section className="detail-related">
                    <h3>추천 메뉴</h3>
                    <p>{item.recommendedMenu.join(" · ")}</p>
                    {foods
                        .filter((food) => item.foodIds.includes(food.id))
                        .map((food) => (
                            <button
                                key={food.id}
                                className="guide-row"
                                onClick={() => onFood(food)}
                            >
                                {food.name} 자세히 보기
                            </button>
                        ))}
                    <Photo
                        src={item.menuImage}
                        alt={`${item.name} 메뉴판`}
                        loading="lazy"
                    />
                </section>
            )}
            {orderPhrases.length > 0 && (
                <section className="detail-related">
                    <h3>주문할 때 쓰는 표현</h3>
                    {orderPhrases.map((phrase) => (
                        <button
                            key={phrase.id}
                            className="guide-row"
                            onClick={() => onPhrase(phrase)}
                        >
                            <span>
                                <strong>{phrase.translation}</strong>
                                <small lang={book.languageTag}>
                                    {phrase.text}
                                </small>
                            </span>
                        </button>
                    ))}
                </section>
            )}
            {visit?.visitTip && (
                <section className="detail-related">
                    <h3>방문 팁</h3>
                    <p>{visit.visitTip}</p>
                </section>
            )}
            {visit?.sources && (
                <section className="detail-related detail-sources">
                    <h3>참고 자료</h3>
                    <ul>
                        {visit.sources.map((source) => (
                            <li key={source.url}>
                                <a
                                    href={source.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {source.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {item.imageCredit ? (
                <p className="muted detail-sources">
                    <a
                        href={item.imageCredit.url}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {item.imageCredit.caption}
                    </a>
                    {" · "}
                    <a
                        href={item.imageCredit.licenseUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        라이선스
                    </a>
                </p>
            ) : (
                item.image && <p className="muted">사진은 참고 이미지입니다.</p>
            )}
        </DetailLayout>
    );
}
