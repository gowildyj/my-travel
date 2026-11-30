import { ChevronRight } from "lucide-react";
import { Photo } from "../components/common/Photo";
import { destination, guideTopics } from "../data/yantai/destination";

export function DestinationPage({
    onTopic,
}: {
    onTopic: (id: string) => void;
}) {
    return (
        <>
            <div className="page-heading">
                <span className="section-kicker">DESTINATION GUIDE</span>
                <h1>{destination.name} 여행 가이드</h1>
                <p>{destination.summary}</p>
            </div>
            <Photo
                className="destination-photo"
                src={destination.image}
                alt="해안 도시 참고 사진"
            />
            <section className="guide-index" aria-label="가이드 주제">
                {guideTopics.map((topic) => (
                    <button
                        key={topic.id}
                        className="guide-row"
                        onClick={() => onTopic(topic.id)}
                    >
                        <span>
                            <strong>{topic.title}</strong>
                            <small>
                                {topic.summary}
                                {topic.needsVerification && " · 확인 필요"}
                            </small>
                        </span>
                        <ChevronRight size={20} />
                    </button>
                ))}
            </section>
        </>
    );
}
