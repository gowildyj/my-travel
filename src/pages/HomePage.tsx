import { Photo } from "../components/common/Photo";
import { destination } from "../data/yantai/destination";
import { ChevronRight, Compass, Languages } from "lucide-react";
import { days } from "../data/yantai/itinerary";
import { categories } from "../data/yantai/categories";
import { TripHero } from "../components/travel/TripHero";
import type { Page, Section } from "../types/travel";

export function HomePage({
    navigate,
    openDay,
    explore,
    openSection,
    onDestination,
}: {
    navigate: (page: Page) => void;
    openDay: (day: number) => void;
    explore: (filter: string) => void;
    openSection: (section: Section) => void;
    onDestination: () => void;
}) {
    return (
        <>
            <TripHero onSchedule={() => openDay(0)} />

            <section className="home-section">
                <div className="section-heading">
                    <div>
                        <span className="section-kicker">
                            DESTINATION GUIDE
                        </span>
                        <h2>{destination.name} 여행지 소개</h2>
                    </div>
                </div>
                <button className="destination-link" onClick={onDestination}>
                    <Photo src={destination.image} alt="" loading="lazy" />
                    <span>
                        {destination.summary}
                        <strong>
                            여행 가이드 보기 <ChevronRight size={17} />
                        </strong>
                    </span>
                </button>
            </section>

            <section className="home-section itinerary-preview">
                <div className="section-heading">
                    <h2>우리의 여행 일정</h2>
                    <button
                        className="text-link"
                        onClick={() => navigate("schedule")}
                    >
                        전체 보기 <ChevronRight size={16} />
                    </button>
                </div>

                <div className="day-circles">
                    {days.map((item, index) => (
                        <button
                            key={item.title}
                            className="day-circle"
                            onClick={() => openDay(index)}
                        >
                            <Photo src={item.image} alt="" />
                            <span className="day-number">DAY {index + 1}</span>
                            <strong>{item.title}</strong>
                        </button>
                    ))}
                </div>
            </section>

            <section className="home-section">
                <div className="section-heading">
                    <div>
                        <span className="section-kicker">DISCOVER YANTAI</span>
                        <h2>여행을 즐겨볼까요?</h2>
                    </div>
                    <Compass size={23} className="accent-icon" />
                </div>

                <div className="category-grid">
                    {categories.map((item) => (
                        <button
                            className="category-card"
                            key={item.title}
                            onClick={() => explore(item.filter)}
                        >
                            <Photo src={item.image} alt="" loading="lazy" />
                            <div className="category-shade" />
                            <div className="category-content">
                                <item.icon size={19} />
                                <strong>{item.title}</strong>
                                <ChevronRight size={17} />
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            <button
                className="language-banner"
                onClick={() => openSection("phrases")}
            >
                <div className="language-icon">
                    <Languages size={27} />
                </div>
                <div>
                    <strong>여행 중국어</strong>
                    <p>필요할 때 바로 보여주는 현지 표현</p>
                </div>
                <ChevronRight size={20} />
            </button>

            <p className="footer-note">A little journey, a lovely memory.</p>
        </>
    );
}
