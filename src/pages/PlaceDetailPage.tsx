import {
    CarTaxiFront,
    ChevronRight,
    Compass,
    Heart,
    Lightbulb,
    MapPin,
    MessageCircle,
} from "lucide-react";
import { useState } from "react";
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
    const [taxiHelp, setTaxiHelp] = useState(false);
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
    ].filter((fact) => fact.value);
    const orderPhrases =
        item.kind === "foods"
            ? item.orderPhraseIds.flatMap((id) =>
                  book.phrases.filter((phrase) => phrase.id === id),
              )
            : [];

    return (
        <DetailLayout
            title={item.name}
            image={item.image}
            tag={contentCategory(item)}
            onClose={onClose}
        >
            <div className="section-heading content-title">
                <h2>{item.name}</h2>
                <button
                    className={`icon-button detail-favorite ${favorite ? "liked" : ""}`}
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
                    {item.koreanReading && <span>{item.koreanReading}</span>}
                </div>
            )}
            {item.imageCredit && (
                <p className="detail-photo-caption">
                    {item.imageCredit.caption}
                </p>
            )}
            <p>{item.description}</p>
            {item.sample && (
                <p className="muted">샘플 정보 · 실제 방문 전에 확인하세요.</p>
            )}
            {facts.length > 0 && (
                <div className="detail-facts-band">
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
                </div>
            )}
            {(visit?.mapUrl || visit?.address) && (
                <div className="detail-travel-actions">
                    {visit.mapUrl && (
                        <a
                            className="primary-button"
                            href={visit.mapUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <MapPin size={19} aria-hidden="true" /> 지도에서
                            보기
                        </a>
                    )}
                    {visit.address && (
                        <button
                            type="button"
                            className="primary-button detail-taxi"
                            aria-expanded={taxiHelp}
                            aria-controls="detail-taxi-help"
                            onClick={() => {
                                setTaxiHelp(!taxiHelp);
                                if (!taxiHelp && visit.address)
                                    copy(visit.address);
                            }}
                        >
                            <CarTaxiFront size={19} aria-hidden="true" /> 택시
                            부르기
                        </button>
                    )}
                </div>
            )}
            {taxiHelp && visit?.address && (
                <aside id="detail-taxi-help" className="detail-taxi-help">
                    <strong>알리페이에서 滴滴出行 열기</strong>
                    <p>
                        출발지를 현재 위치로 선택하고 목적지에 아래 주소를
                        붙여넣으세요. 승차 위치와 목적지를 확인한 뒤 디디에서
                        호출하세요.
                    </p>
                    <p lang={book.languageTag}>{visit.address}</p>
                </aside>
            )}
            {item.kind === "places" && item.highlights && (
                <section className="detail-related place-highlights">
                    <h3>
                        <Compass size={21} aria-hidden="true" /> 둘러볼 곳
                    </h3>
                    {item.highlights.map((highlight) => (
                        <div key={highlight.title} className="place-highlight">
                            <h4>{highlight.title}</h4>
                            <p>{highlight.text}</p>
                            {highlight.image && (
                                <figure>
                                    <Photo
                                        src={highlight.image}
                                        alt={highlight.caption ?? ""}
                                        loading="lazy"
                                    />
                                    {highlight.caption && (
                                        <figcaption>
                                            {highlight.caption}
                                        </figcaption>
                                    )}
                                </figure>
                            )}
                        </div>
                    ))}
                </section>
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
                                className="detail-link-card"
                                onClick={() => onFood(food)}
                            >
                                <span>{food.name}</span>
                                <ChevronRight size={20} aria-hidden="true" />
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
                    <h3>
                        <MessageCircle size={20} aria-hidden="true" /> 식당에서
                        바로 쓰는 말
                    </h3>
                    {orderPhrases.map((phrase) => (
                        <button
                            key={phrase.id}
                            className="detail-link-card"
                            onClick={() => onPhrase(phrase)}
                        >
                            <span>
                                <strong>{phrase.translation}</strong>
                                <small lang={book.languageTag}>
                                    {phrase.text}
                                </small>
                            </span>
                            <ChevronRight size={20} aria-hidden="true" />
                        </button>
                    ))}
                </section>
            )}
            {visit?.visitTip && (
                <section className="detail-related detail-visit-tip">
                    <h3>
                        <Lightbulb size={21} aria-hidden="true" /> 방문 팁
                    </h3>
                    <p>{visit.visitTip}</p>
                </section>
            )}
        </DetailLayout>
    );
}
