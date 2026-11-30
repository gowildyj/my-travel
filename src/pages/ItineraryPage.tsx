import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "../components/common/Photo";
import type { ContentLink } from "../types/content";
import { days } from "../data/yantai/itinerary";

export function ItineraryPage({
    day,
    setDay,
    onDestination,
}: {
    day: number;
    setDay: (day: number) => void;
    onDestination: (destination: ContentLink) => void;
}) {
    return (
        <>
            <div className="page-heading">
                <span className="section-kicker">OUR ITINERARY</span>
                <h1>여행 일정</h1>
                <p>서두르지 않고, 우리만의 속도로.</p>
            </div>

            <div className="day-tabs">
                {days.map((item, index) => (
                    <button
                        key={item.title}
                        className={day === index ? "active" : ""}
                        onClick={() => setDay(index)}
                    >
                        <span>DAY {index + 1}</span>
                        <strong>{item.title}</strong>
                    </button>
                ))}
            </div>

            <div className="schedule-cover">
                <Photo src={days[day].image} alt="" />
                <div>
                    <span>DAY 0{day + 1}</span>
                    <h2>{days[day].title}</h2>
                </div>
            </div>

            <div className="section-heading schedule-heading">
                <h2>하루 일정</h2>
                <div className="day-arrows">
                    <button
                        aria-label="이전 날짜"
                        disabled={day === 0}
                        onClick={() => setDay(day - 1)}
                    >
                        <ChevronLeft size={21} />
                    </button>
                    <button
                        aria-label="다음 날짜"
                        disabled={day === days.length - 1}
                        onClick={() => setDay(day + 1)}
                    >
                        <ChevronRight size={21} />
                    </button>
                </div>
            </div>

            <div className="timeline">
                {days[day].events.map(({ destination, ...event }, index) => (
                    <article className="timeline-item" key={index}>
                        <div className="timeline-marker">
                            <span />
                        </div>
                        <div className="timeline-body">
                            <span className="event-time">{event.time}</span>
                            <h3>
                                {destination ? (
                                    <button
                                        className="timeline-link"
                                        onClick={() =>
                                            onDestination(destination)
                                        }
                                    >
                                        {event.title} <ChevronRight size={17} />
                                    </button>
                                ) : (
                                    event.title
                                )}
                            </h3>
                            <p>{event.desc}</p>
                        </div>
                        <Photo src={event.image} alt="" loading="lazy" />
                    </article>
                ))}
            </div>
            <p className="muted notice">
                예시 일정입니다. 항공편과 실제 방문 장소는 확정 후 변경할 수
                있습니다.
            </p>
        </>
    );
}
