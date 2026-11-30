import { DetailLayout } from "../components/layout/DetailLayout";
import type { GuideTopic } from "../types/content";

export function GuideDetailPage({
    topic,
    onClose,
}: {
    topic: GuideTopic;
    onClose: () => void;
}) {
    return (
        <DetailLayout title={topic.title} image={topic.image} onClose={onClose}>
            <span className="section-kicker">옌타이 여행 가이드</span>
            <h2>{topic.title}</h2>
            {topic.needsVerification && (
                <p className="muted">
                    확인 필요 · 여행 전 최신 안내를 확인하세요.
                </p>
            )}
            {topic.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
            ))}
            {topic.image && <p className="muted">참고 이미지</p>}
        </DetailLayout>
    );
}
