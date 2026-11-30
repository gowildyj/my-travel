import { DetailLayout } from "../components/layout/DetailLayout";
import type { TravelPhrase } from "../types/content";

export function PhraseDisplayPage({
    phrase,
    languageTag,
    onClose,
}: {
    phrase: TravelPhrase;
    languageTag: string;
    onClose: () => void;
}) {
    return (
        <DetailLayout title={phrase.translation} onClose={onClose}>
            <div className="phrase-display">
                <p lang={languageTag}>{phrase.text}</p>
                <span>{phrase.pronunciation}</span>
                <h2>{phrase.translation}</h2>
            </div>
        </DetailLayout>
    );
}
