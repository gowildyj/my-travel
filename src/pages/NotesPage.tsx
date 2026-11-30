import { Trash2 } from "lucide-react";
import { useState } from "react";
import { useSaved } from "../hooks/useSaved";
import { OwnerTabs } from "../components/common/OwnerTabs";
import type { Note } from "../types/travel";

export function NotesPage() {
    const [owner, setOwner] = useState("공통");
    const [draft, setDraft] = useState("");
    const [notes, setNotes] = useSaved<Note[]>("mt:notes", []);

    return (
        <>
            <OwnerTabs owner={owner} setOwner={setOwner} />
            <form
                data-unsaved-draft={draft.length > 0}
                onSubmit={(event) => {
                    event.preventDefault();
                    if (!draft.trim()) return;
                    setNotes((old) => [
                        {
                            id: crypto.randomUUID(),
                            owner,
                            text: draft.trim(),
                        },
                        ...old,
                    ]);
                    setDraft("");
                }}
            >
                <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder={`${owner} 메모를 작성하세요.`}
                    rows={4}
                    aria-label="여행 메모"
                />
                <button
                    className="primary-button full"
                    disabled={!draft.trim()}
                >
                    메모 저장
                </button>
            </form>

            <div className="note-list">
                {notes
                    .filter((item) => item.owner === owner)
                    .map((item) => (
                        <article className="note-card" key={item.id}>
                            <div className="section-heading">
                                <span className="section-kicker">
                                    {item.owner}의 메모
                                </span>
                                <button
                                    className="icon-button"
                                    aria-label="메모 삭제"
                                    onClick={() =>
                                        setNotes((old) =>
                                            old.filter(
                                                (value) => value.id !== item.id,
                                            ),
                                        )
                                    }
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                            <p>{item.text}</p>
                        </article>
                    ))}
            </div>
        </>
    );
}
