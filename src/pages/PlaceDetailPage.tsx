import { ArrowLeft, Copy, Heart } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import type { Place } from "../types/travel";

export function PlaceDetailPage({
    selected,
    favorite,
    toggleFavorite,
    copy,
    onClose,
}: {
    selected: Place;
    favorite: boolean;
    toggleFavorite: (id: number) => void;
    copy: (text: string) => void;
    onClose: () => void;
}) {
    const backButton = useRef<HTMLButtonElement>(null);

    useLayoutEffect(() => {
        backButton.current?.focus({ preventScroll: true });
    }, []);

    return (
        <div className="overlay detail-overlay" onClick={onClose}>
            <section
                className="bottom-sheet detail-sheet"
                role="dialog"
                aria-modal="true"
                aria-label={selected.name}
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => {
                    if (event.key === "Escape") onClose();
                }}
            >
                <div className="detail-cover">
                    <img src={selected.image} alt="" />
                    <button
                        ref={backButton}
                        className="close-floating"
                        aria-label="탐색으로 돌아가기"
                        onClick={onClose}
                    >
                        <ArrowLeft size={22} />
                    </button>
                </div>
                <div className="detail-content">
                    <span className="section-kicker">{selected.category}</span>
                    <div className="section-heading">
                        <h2>{selected.name}</h2>
                        <button
                            className={`icon-button ${favorite ? "liked" : ""}`}
                            aria-label="즐겨찾기"
                            aria-pressed={favorite}
                            onClick={() => toggleFavorite(selected.id)}
                        >
                            <Heart
                                size={24}
                                fill={favorite ? "currentColor" : "none"}
                            />
                        </button>
                    </div>
                    <div className="chinese-name">
                        <strong lang="zh-CN">{selected.chinese}</strong>
                        <button
                            className="icon-button"
                            aria-label="중국어 이름 복사"
                            onClick={() => copy(selected.chinese)}
                        >
                            <Copy size={20} />
                        </button>
                    </div>
                    <p>{selected.description}</p>
                    <p className="muted">
                        사진은 디자인 확인용 참고 이미지입니다.
                    </p>
                    <button
                        className="primary-button full"
                        onClick={() => copy(selected.chinese)}
                    >
                        <Copy size={18} /> 중국어 이름 복사
                    </button>
                </div>
            </section>
        </div>
    );
}
