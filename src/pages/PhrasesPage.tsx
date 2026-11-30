import { Heart, Maximize2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { CopyButton } from "../components/common/CopyButton";
import type { Phrasebook, TravelPhrase } from "../types/content";

type PhrasesPageProps = {
    book: Phrasebook;
    favorites: string[];
    toggleFavorite: (id: string) => void;
    onShow: (phrase: TravelPhrase) => void;
    copy: (text: string) => void;
};

function normalize(value: string) {
    return value
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .normalize("NFC")
        .toLowerCase();
}

export function PhrasesPage({
    book,
    favorites,
    toggleFavorite,
    onShow,
    copy,
}: PhrasesPageProps) {
    const [params, setParams] = useSearchParams();
    const query = params.get("q") ?? "";
    const category = params.get("category") ?? "";
    const savedOnly = params.has("saved");
    const categories = [
        ...new Set(book.phrases.map((phrase) => phrase.category)),
    ];
    const words = normalize(query.trim()).split(/\s+/u).filter(Boolean);

    function updateFilter(key: string, value: string) {
        const next = new URLSearchParams(params);
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next, { replace: true, preventScrollReset: true });
    }

    const matches = book.phrases.filter((phrase) => {
        const text = normalize(
            [
                phrase.translation,
                phrase.text,
                phrase.pronunciation,
                ...phrase.keywords,
            ].join(" "),
        );
        return (
            (!category || category === phrase.category) &&
            (!savedOnly || favorites.includes(phrase.id)) &&
            words.every((word) => text.includes(word))
        );
    });

    return (
        <>
            <div className="phrase-controls">
                <label htmlFor="phrase-search">표현 검색</label>
                <input
                    id="phrase-search"
                    type="search"
                    value={query}
                    placeholder={`한국어, ${book.languageName}, 발음 또는 키워드`}
                    onChange={(event) => updateFilter("q", event.target.value)}
                />
                <div className="chips" aria-label="표현 분류">
                    {["", ...categories].map((option) => (
                        <button
                            key={option}
                            className={`chip ${option === category ? "active" : ""}`}
                            aria-pressed={option === category}
                            onClick={() => updateFilter("category", option)}
                        >
                            {option || "전체"}
                        </button>
                    ))}
                </div>
                <button
                    className={`chip ${savedOnly ? "active" : ""}`}
                    aria-pressed={savedOnly}
                    onClick={() => updateFilter("saved", savedOnly ? "" : "1")}
                >
                    즐겨찾기만 보기
                </button>
            </div>
            <div className="phrase-list">
                {matches.map((phrase) => (
                    <article className="phrase-card" key={phrase.id}>
                        <p>{phrase.translation}</p>
                        <div className="phrase-chinese">
                            <h2 lang={book.languageTag}>{phrase.text}</h2>
                            <CopyButton
                                label={`${book.languageName} 복사`}
                                onCopy={() => copy(phrase.text)}
                            />
                        </div>
                        <span>{phrase.pronunciation}</span>
                        <div className="phrase-actions">
                            <button
                                className="text-link"
                                onClick={() => onShow(phrase)}
                            >
                                <Maximize2 size={17} /> 크게 보기
                            </button>
                            <button
                                className={`icon-button ${favorites.includes(phrase.id) ? "liked" : ""}`}
                                aria-label={`${phrase.translation} 즐겨찾기`}
                                aria-pressed={favorites.includes(phrase.id)}
                                onClick={() => toggleFavorite(phrase.id)}
                            >
                                <Heart
                                    size={21}
                                    fill={
                                        favorites.includes(phrase.id)
                                            ? "currentColor"
                                            : "none"
                                    }
                                />
                            </button>
                        </div>
                    </article>
                ))}
                {matches.length === 0 && (
                    <p className="empty-state" role="status">
                        조건에 맞는 표현이 없습니다.
                    </p>
                )}
            </div>
        </>
    );
}
