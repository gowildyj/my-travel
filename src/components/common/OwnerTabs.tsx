import { members } from "../../data/members";

export function OwnerTabs({
    owner,
    setOwner,
}: {
    owner: string;
    setOwner: (owner: string) => void;
}) {
    return (
        <div className="chips">
            {["공통", ...members.map((item) => item.name)].map((name) => (
                <button
                    key={name}
                    className={`chip ${owner === name ? "active" : ""}`}
                    onClick={() => setOwner(name)}
                >
                    {name}
                </button>
            ))}
        </div>
    );
}
