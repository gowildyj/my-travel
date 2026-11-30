import { Photo } from "../common/Photo";
import { ArrowRight, CalendarDays } from "lucide-react";
import { images } from "../../data/yantai/images";

export function TripHero({ onSchedule }: { onSchedule: () => void }) {
    return (
        <section className="hero">
            <Photo
                src={images.hero}
                alt="여행 분위기를 표현한 해안 도시 사진"
            />
            <div className="hero-shade" />
            <div className="hero-content">
                <span className="eyebrow">CHINA &nbsp; / &nbsp; YANTAI</span>
                <h1>
                    우리 가족의
                    <br />
                    옌타이 여행
                </h1>
                <p>
                    <CalendarDays size={16} /> 2027년 1월 · 3박 4일
                </p>
                <button className="hero-link" onClick={onSchedule}>
                    여행 일정 보기 <ArrowRight size={18} />
                </button>
            </div>
            <span className="hero-caption">TRAVEL TOGETHER</span>
        </section>
    );
}
