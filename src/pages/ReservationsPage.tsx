import { ChevronRight } from "lucide-react";
import { DetailLayout } from "../components/layout/DetailLayout";
import { reservationPlans } from "../data/yantai/reservations";
import type { Reservation } from "../types/travel";

type ReservationControls = {
    item: Reservation;
    onUpdate: (item: Reservation) => void;
};

function ReservationMemo({ item, onUpdate }: ReservationControls) {
    return (
        <label className="reservation-memo">
            <span>메모</span>
            <textarea
                aria-label={`${item.title} 메모`}
                rows={2}
                placeholder="짧은 메모 추가"
                value={item.detail}
                onChange={(event) =>
                    onUpdate({ ...item, detail: event.target.value })
                }
            />
        </label>
    );
}

export function ReservationsPage({
    reservations,
    onUpdate,
    onOpen,
}: {
    reservations: Reservation[];
    onUpdate: ReservationControls["onUpdate"];
    onOpen: (id: string) => void;
}) {
    return (
        <div className="reservation-list">
            <p className="muted">2027년 1월 25일–28일 · 3박 4일</p>
            {reservations.map((item) => (
                <article className="reservation-card" key={item.id}>
                    <button
                        className="reservation-open"
                        onClick={() => onOpen(item.id)}
                    >
                        <span>
                            <strong>{item.title}</strong>
                            <small>
                                {reservationPlans[item.id]?.summary ??
                                    "예약 정보 확인 필요"}
                            </small>
                        </span>
                        <ChevronRight size={20} aria-hidden="true" />
                    </button>
                    <button
                        className={`status-pill ${item.confirmed ? "confirmed" : ""}`}
                        aria-pressed={item.confirmed}
                        onClick={() =>
                            onUpdate({ ...item, confirmed: !item.confirmed })
                        }
                    >
                        {item.confirmed ? "예약 완료" : "예약 미정"}
                    </button>
                    <ReservationMemo item={item} onUpdate={onUpdate} />
                </article>
            ))}
            <p className="muted notice">
                메모와 예약 상태는 이 기기에만 저장됩니다.
            </p>
        </div>
    );
}

export function ReservationDetailPage({
    item,
    onUpdate,
    onClose,
}: ReservationControls & { onClose: () => void }) {
    const plan = reservationPlans[item.id];

    return (
        <DetailLayout title={item.title} tag="예약 관리" onClose={onClose}>
            <h2>{item.title}</h2>
            <p>{plan?.summary ?? "예약 정보 확인 필요"}</p>
            {item.id === "flight" && (
                <p className="muted">
                    출발·도착 시각은 각 공항의 현지 시각입니다.
                </p>
            )}
            {plan?.groups.map((group) => (
                <section className="detail-related" key={group.title}>
                    <h3>{group.title}</h3>
                    <dl className="detail-facts">
                        {group.fields.map(([label, value]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
            <ReservationMemo item={item} onUpdate={onUpdate} />
        </DetailLayout>
    );
}
