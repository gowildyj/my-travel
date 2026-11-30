import { Heart } from "lucide-react";
import { catalog, contentCategory } from "../data/yantai/catalog";
import { PlaceCard } from "../components/travel/PlaceCard";
import type { TravelContent } from "../types/content";

export function ExplorePage({
    filter,
    setFilter,
    favorites,
    toggleFavorite,
    setSelected,
}: {
    filter: string;
    setFilter: (filter: string) => void;
    favorites: number[];
    toggleFavorite: (id: number) => void;
    setSelected: (item: TravelContent) => void;
}) {
    return (
        <>
            <div className="page-heading">
                <span className="section-kicker">EXPLORE THE CITY</span>
                <h1>옌타이 둘러보기</h1>
                <p>먹고, 보고, 쉬고. 우리만의 여행을 찾아보세요.</p>
            </div>

            <div className="chips">
                {[
                    "전체",
                    "가볼 곳",
                    "먹거리",
                    "식당 · 카페",
                    "쇼핑",
                    "저장한 곳",
                ].map((item) => (
                    <button
                        key={item}
                        className={`chip ${filter === item ? "active" : ""}`}
                        aria-pressed={filter === item}
                        onClick={() => setFilter(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="place-grid">
                {catalog
                    .filter(
                        (item) =>
                            filter === "전체" ||
                            (filter === "저장한 곳"
                                ? favorites.includes(item.id)
                                : contentCategory(item) === filter),
                    )
                    .map((item) => (
                        <PlaceCard
                            key={item.id}
                            item={item}
                            favorite={favorites.includes(item.id)}
                            setSelected={setSelected}
                            toggleFavorite={toggleFavorite}
                        />
                    ))}
            </div>

            {filter === "저장한 곳" && favorites.length === 0 && (
                <div className="empty-state">
                    <Heart size={35} />
                    <p>마음에 드는 장소를 저장해 보세요.</p>
                </div>
            )}
        </>
    );
}
