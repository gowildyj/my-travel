import { Check, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSaved } from "../hooks/useSaved";
import { OwnerTabs } from "../components/common/OwnerTabs";
import { initialChecklist } from "../data/yantai/checklist";
import type { ChecklistItem } from "../types/travel";

export function ChecklistPage({
    isShopping = false,
}: {
    isShopping?: boolean;
}) {
    const [owner, setOwner] = useState("공통");
    const [draft, setDraft] = useState("");
    const [items, setItems] = useSaved<ChecklistItem[]>(
        isShopping ? "mt:shopping" : "mt:checklist",
        isShopping ? [] : initialChecklist,
    );
    const visible = items.filter((item) => item.owner === owner);
    const completed = visible.filter((item) => item.done).length;

    return (
        <>
            <OwnerTabs owner={owner} setOwner={setOwner} />
            <div className="progress-panel">
                <span>{owner} 목록</span>
                <strong>
                    {completed} / {visible.length}
                </strong>
                <div className="progress-track">
                    <div
                        style={{
                            width: `${visible.length ? (completed / visible.length) * 100 : 0}%`,
                        }}
                    />
                </div>
            </div>

            <div className="editable-list">
                {visible.map((item) => (
                    <div className="checklist-row" key={item.id}>
                        <button
                            aria-label={`${item.text} 완료 상태 변경`}
                            aria-pressed={item.done}
                            className={`check-button ${item.done ? "checked" : ""}`}
                            onClick={() =>
                                setItems((old) =>
                                    old.map((value) =>
                                        value.id === item.id
                                            ? {
                                                  ...value,
                                                  done: !value.done,
                                              }
                                            : value,
                                    ),
                                )
                            }
                        >
                            {item.done && <Check size={17} />}
                        </button>
                        <span className={item.done ? "completed-text" : ""}>
                            {item.text}
                        </span>
                        <button
                            className="icon-button muted"
                            aria-label="항목 삭제"
                            onClick={() =>
                                setItems((old) =>
                                    old.filter((value) => value.id !== item.id),
                                )
                            }
                        >
                            <Trash2 size={17} />
                        </button>
                    </div>
                ))}
                {visible.length === 0 && (
                    <p className="muted notice">아직 등록된 항목이 없습니다.</p>
                )}
            </div>

            <form
                data-unsaved-draft={draft.length > 0}
                className="add-row"
                onSubmit={(event) => {
                    event.preventDefault();
                    if (!draft.trim()) return;
                    const item = {
                        id: crypto.randomUUID(),
                        text: draft.trim(),
                        owner,
                        done: false,
                    };
                    setItems((previous) => [...previous, item]);
                    setDraft("");
                }}
            >
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="새 항목 추가"
                    aria-label="새 항목"
                />
                <button
                    className="primary-button square"
                    aria-label="추가"
                    disabled={!draft.trim()}
                >
                    <Plus size={23} />
                </button>
            </form>
        </>
    );
}
