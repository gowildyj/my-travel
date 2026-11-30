import { ChevronDown, Plane } from "lucide-react";
import { members } from "../../data/members";

export function AppHeader({
    member,
    onHome,
    onProfile,
}: {
    member: string;
    onHome: () => void;
    onProfile: () => void;
}) {
    const profile = members.find((item) => item.name === member) ?? members[2];

    return (
        <header className="app-header">
            <button className="wordmark" onClick={onHome}>
                my travel<span>.</span>
                <Plane size={21} strokeWidth={1.5} />
            </button>

            <button
                className="profile-button"
                onClick={onProfile}
                aria-label="가족 프로필 선택"
            >
                <span className="avatar" style={{ background: profile.color }}>
                    {profile.avatar}
                </span>
                <span>{member}</span>
                <ChevronDown size={14} />
            </button>
        </header>
    );
}
