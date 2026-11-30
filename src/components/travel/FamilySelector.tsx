import { Check, X } from "lucide-react";
import { members } from "../../data/members";

export function FamilySelector({
    member,
    setMember,
    onClose,
}: {
    member: string;
    setMember: (name: string) => void;
    onClose: () => void;
}) {
    return (
        <div className="overlay" onClick={onClose}>
            <section
                className="bottom-sheet"
                role="dialog"
                aria-modal="true"
                aria-label="프로필 선택"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="sheet-handle" />
                <div className="section-heading">
                    <h2>우리 가족</h2>
                    <button
                        className="icon-button"
                        aria-label="닫기"
                        onClick={onClose}
                    >
                        <X size={24} />
                    </button>
                </div>
                <p className="muted">사용할 프로필을 선택하세요.</p>
                <div className="profile-grid">
                    {members.map((item) => (
                        <button
                            key={item.name}
                            className={`profile-option ${member === item.name ? "selected" : ""}`}
                            onClick={() => {
                                setMember(item.name);
                                onClose();
                            }}
                        >
                            <span
                                className="family-avatar"
                                style={{ background: item.color }}
                            >
                                {item.avatar}
                            </span>
                            <strong>{item.name}</strong>
                            {member === item.name && <Check size={17} />}
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}
