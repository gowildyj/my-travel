import { Heart } from "lucide-react";
import type { Place } from "../../types/travel";

export function PlaceCard({
    item,
    favorite,
    setSelected,
    toggleFavorite,
}: {
    item: Place;
    favorite: boolean;
    setSelected: (item: Place) => void;
    toggleFavorite: (id: number) => void;
}) {
    return (
        <article className="place-card">
            <div className="place-image">
                <button
                    className="photo-button"
                    onClick={() => setSelected(item)}
                >
                    <img src={item.image} alt="" loading="lazy" />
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
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.chinese}</p>
            </button>
        </article>
    );
}
