import { Heart } from "lucide-react";
import type { TravelContent } from "../../types/content";
import { contentCategory } from "../../data/yantai/catalog";
import { Photo } from "../common/Photo";

export function PlaceCard({
    item,
    favorite,
    setSelected,
    toggleFavorite,
}: {
    item: TravelContent;
    favorite: boolean;
    setSelected: (item: TravelContent) => void;
    toggleFavorite: (id: number) => void;
}) {
    return (
        <article className="place-card">
            <div className="place-image">
                <button
                    className="photo-button"
                    aria-label={`${item.name} 상세 보기`}
                    onClick={() => setSelected(item)}
                >
                    <Photo src={item.image} alt="" loading="lazy" />
                </button>
                <button
                    className={`favorite-button ${favorite ? "liked" : ""}`}
                    aria-label={`${item.name} 즐겨찾기`}
                    aria-pressed={favorite}
                    onClick={() => toggleFavorite(item.id)}
                >
                    <Heart
                        size={19}
                        fill={favorite ? "currentColor" : "none"}
                    />
                </button>
            </div>
            <button className="place-info" onClick={() => setSelected(item)}>
                <span>{contentCategory(item)}</span>
                <h3>{item.name}</h3>
                <p>{item.localName}</p>
            </button>
        </article>
    );
}
