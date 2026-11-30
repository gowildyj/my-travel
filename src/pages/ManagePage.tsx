import { AppVersionSettings } from "../components/travel/AppVersionSettings";
import {
    ChevronRight,
    Languages,
    ListChecks,
    NotebookPen,
    ShoppingBag,
    Ticket,
    Users,
    Wallet,
} from "lucide-react";
import { members } from "../data/members";
import type { Section } from "../types/travel";

export function ManagePage({
    member,
    setMember,
    openSection,
}: {
    member: string;
    setMember: (member: string) => void;
    openSection: (section: Section) => void;
}) {
    return (
        <>
            <div className="page-heading">
                <span className="section-kicker">TRAVEL ORGANIZER</span>
                <h1>여행 관리</h1>
                <p>필요한 것만, 편리하게 관리하세요.</p>
            </div>

            <section className="family-panel">
                <div className="section-heading">
                    <h2>우리 가족</h2>
                    <Users size={21} />
                </div>
                <div className="family-grid">
                    {members.map((item) => (
                        <button
                            key={item.name}
                            className={
                                member === item.name ? "selected-member" : ""
                            }
                            onClick={() => setMember(item.name)}
                        >
                            <span
                                className="family-avatar"
                                style={{ background: item.color }}
                            >
                                {item.avatar}
                            </span>
                            <strong>{item.name}</strong>
                            {member === item.name && (
                                <span className="member-selected">선택됨</span>
                            )}
                        </button>
                    ))}
                </div>
            </section>

            {[
                {
                    title: "여행 준비",
                    items: [
                        {
                            name: "체크리스트",
                            desc: "공통 및 개인별 준비물",
                            icon: ListChecks,
                            key: "checklist" as const,
                        },
                        {
                            name: "예약 관리",
                            desc: "항공권 · 호텔 · 체험",
                            icon: Ticket,
                            key: "reservations" as const,
                        },
                    ],
                },
                {
                    title: "여행 기록",
                    items: [
                        {
                            name: "여행 메모",
                            desc: "기억하고 싶은 이야기",
                            icon: NotebookPen,
                            key: "notes" as const,
                        },
                        {
                            name: "쇼핑 목록",
                            desc: "사고 싶은 물건과 선물",
                            icon: ShoppingBag,
                            key: "shopping" as const,
                        },
                        {
                            name: "예산 및 지출",
                            desc: "여행 경비 관리",
                            icon: Wallet,
                            key: "expenses" as const,
                        },
                        {
                            name: "여행 중국어",
                            desc: "현지에서 필요한 표현",
                            icon: Languages,
                            key: "phrases" as const,
                        },
                    ],
                },
            ].map((group) => (
                <section className="management-group" key={group.title}>
                    <h2>{group.title}</h2>
                    {group.items.map((item) => (
                        <button
                            className="management-row"
                            key={item.key}
                            onClick={() => openSection(item.key)}
                        >
                            <span className="management-icon">
                                <item.icon size={23} strokeWidth={1.7} />
                            </span>
                            <span className="management-label">
                                <strong>{item.name}</strong>
                                <small>{item.desc}</small>
                            </span>
                            <ChevronRight size={19} />
                        </button>
                    ))}
                </section>
            ))}
            <AppVersionSettings />
        </>
    );
}
