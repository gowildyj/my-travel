import type { TravelContent } from "../../types/content";
import { foods } from "./foods";
import { places } from "./places";
import { restaurants } from "./restaurants";

// IDs 1–7 belong to the original catalog and are stored in mt:favorites.
export const catalog: TravelContent[] = [
    ...places,
    ...foods,
    ...restaurants,
].sort((first, second) => first.id - second.id);

export function contentCategory(item: TravelContent) {
    switch (item.kind) {
        case "places":
            return item.category;
        case "foods":
            return "먹거리";
        case "restaurants":
            return "식당 · 카페";
    }
}
