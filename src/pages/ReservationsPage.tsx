import { useSaved } from "../hooks/useSaved";
import { initialReservations } from "../data/yantai/reservations";

export function ReservationsPage() {
    const [reservations, setReservations] = useSaved(
        "mt:reservations",
        initialReservations,
    );

    return (
        <div className="reservation-list">
            {reservations.map((item) => (
                <article className="reservation-card" key={item.id}>
                    <div className="section-heading">
                        <h3>{item.title}</h3>
                        <button
                            className={`status-pill ${item.confirmed ? "confirmed" : ""}`}
                            onClick={() =>
                                setReservations((old) =>
                                    old.map((value) =>
                                        value.id === item.id
                                            ? {
                                                  ...value,
                                                  confirmed: !value.confirmed,
                                              }
                                            : value,
                                    ),
                                )
                            }
                        >
                            {item.confirmed ? "예약 완료" : "예약 미정"}
                        </button>
                    </div>
                    <textarea
                        aria-label={`${item.title} 예약 상세`}
                        rows={2}
                        value={item.detail}
                        onChange={(event) =>
                            setReservations((old) =>
                                old.map((value) =>
                                    value.id === item.id
                                        ? {
                                              ...value,
                                              detail: event.target.value,
                                          }
                                        : value,
                                ),
                            )
                        }
                    />
                </article>
            ))}
            <p className="muted notice">
                예약 정보는 현재 사용 중인 기기에만 저장됩니다.
            </p>
        </div>
    );
}
