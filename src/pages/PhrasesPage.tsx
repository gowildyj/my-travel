import { Heart } from "lucide-react";
import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { Phrasebook, TravelPhrase } from "../types/content";

type PhrasesPageProps = {
    book: Phrasebook;
    favorites: string[];
    toggleFavorite: (id: string) => void;
    onShow: (phrase: TravelPhrase) => void;
};

function normalize(value: string) {
    return value
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .normalize("NFC")
        .toLowerCase();
}

const compact = (value: string) => value.replace(/\s+/gu, "");

export function PhrasesPage({
    book,
    favorites,
    toggleFavorite,
    onShow,
}: PhrasesPageProps) {
    const [params, setParams] = useSearchParams();
    // Keep the input independent of router updates so typing and IME composition
    // can finish even when the hash route is being replaced.
    const [query, setQuery] = useState(() => params.get("q") ?? "");
    const composing = useRef(false);
    const category = params.get("category") ?? "";
    const savedOnly = params.has("saved");
    const categories = [
        ...new Set(book.phrases.map((phrase) => phrase.category)),
    ];
    const normalized = normalize(query.trim());
    const terms = normalized.split(/\s+/u).filter(Boolean);
    const compactQuery = compact(normalized);

    function updateFilter(key: string, value: string) {
        const next = new URLSearchParams(params);
        if (value) next.set(key, value);
        else next.delete(key);
        if (next.toString() !== params.toString()) {
            setParams(next, { replace: true, preventScrollReset: true });
        }
    }

    const matches = book.phrases.filter((phrase) => {
        if (category && category !== phrase.category) return false;
        if (savedOnly && !favorites.includes(phrase.id)) return false;
        const fields = [
            phrase.translation,
            phrase.text,
            phrase.pronunciation,
            ...phrase.keywords,
        ].map((field) => compact(normalize(field)));
        return (
            fields.some((field) => field.includes(compactQuery)) ||
            terms.every((term) => fields.some((field) => field.includes(term)))
        );
    });

    const categoryChip = (option: string) => (
        <button
            key={option}
            className={`chip ${option === category ? "active" : ""}`}
            aria-pressed={option === category}
            onClick={() => updateFilter("category", option)}
        >
            {option || "전체"}
        </button>
    );

    return (
        <>
            <div className="phrase-controls">
                <label htmlFor="phrase-search">표현 검색</label>
                <input
                    id="phrase-search"
                    type="search"
                    value={query}
                    placeholder={`한국어, ${book.languageName}, 발음 또는 키워드`}
                    onCompositionStart={() => {
                        composing.current = true;
                    }}
                    onCompositionEnd={(event) => {
                        composing.current = false;
                        setQuery(event.currentTarget.value);
                        updateFilter("q", event.currentTarget.value);
                    }}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        if (!composing.current)
                            updateFilter("q", event.target.value);
                    }}
                />
                <div className="chips" aria-label="표현 분류">
                    {categoryChip("")}
                    <button
                        className={`chip phrase-saved-filter ${savedOnly ? "active" : ""}`}
                        aria-label="즐겨찾기만 보기"
                        aria-pressed={savedOnly}
                        onClick={() =>
                            updateFilter("saved", savedOnly ? "" : "1")
                        }
                    >
                        <Heart
                            size={19}
                            fill={savedOnly ? "currentColor" : "none"}
                        />
                    </button>
                    {categories.map(categoryChip)}
                </div>
            </div>
            <div className="phrase-list">
                {matches.map((phrase) => {
                    const saved = favorites.includes(phrase.id);
                    return (
                        <article className="phrase-card" key={phrase.id}>
                            <button
                                className="phrase-open"
                                onClick={() => onShow(phrase)}
                            >
                                <strong lang={book.languageTag}>
                                    {phrase.text}
                                </strong>
                                <span>{phrase.translation}</span>
                                <small>{phrase.pronunciation}</small>
                            </button>
                            <button
                                className={`icon-button ${saved ? "liked" : ""}`}
                                aria-label={`${phrase.translation} 즐겨찾기`}
                                aria-pressed={saved}
                                onClick={() => toggleFavorite(phrase.id)}
                            >
                                <Heart
                                    size={21}
                                    fill={saved ? "currentColor" : "none"}
                                />
                            </button>
                        </article>
                    );
                })}
                {matches.length === 0 && (
                    <p className="empty-state" role="status">
                        조건에 맞는 표현이 없습니다.
                    </p>
                )}
            </div>
        </>
    );
}
