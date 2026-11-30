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
        { label: "주소", value: visit?.address, copyable: true },
        { label: "전화번호", value: visit?.phone, copyable: true },
        { label: "운영시간", value: visit?.hours },
        {
            label: "입장료",
            value: item.kind === "places" ? item.admission : undefined,
        },
        {
            label: "발음",
            value: item.kind === "foods" ? item.pronunciation : undefined,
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
            <div className="section-heading">
                <h2>{item.name}</h2>
                <CopyButton
                    label="장소명 복사"
                    onCopy={() => copy(item.name)}
                />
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
            <div className="chinese-name">
                <strong lang={book.languageTag}>{item.localName}</strong>
                <CopyButton
                    label="현지어 이름 복사"
                    onCopy={() => copy(item.localName)}
                />
            </div>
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
            {item.image && <p className="muted">사진은 참고 이미지입니다.</p>}
            <button
                className="primary-button full"
                onClick={() => copy(item.localName)}
            >
                현지어 이름 복사
            </button>
        </DetailLayout>
    );
}
