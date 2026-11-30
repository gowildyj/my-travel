import { CopyButton } from "../components/common/CopyButton";
import { DetailLayout } from "../components/layout/DetailLayout";
import type { TravelPhrase } from "../types/content";

export function PhraseDisplayPage({
    phrase,
    languageTag,
    copy,
    onClose,
}: {
    phrase: TravelPhrase;
    languageTag: string;
    copy: (text: string) => void;
    onClose: () => void;
}) {
    return (
        <DetailLayout title={phrase.translation} onClose={onClose}>
            <div className="phrase-display">
                <p lang={languageTag}>{phrase.text}</p>
                <span>{phrase.pronunciation}</span>
                <h2>{phrase.translation}</h2>
                <CopyButton
                    label="표현 복사"
                    onCopy={() => copy(phrase.text)}
                />
            </div>
        </DetailLayout>
    );
}
