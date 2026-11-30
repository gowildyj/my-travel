import { Copy } from "lucide-react";

export function CopyButton({
    label,
    onCopy,
}: {
    label: string;
    onCopy: () => void;
}) {
    return (
        <button
            type="button"
            className="icon-button"
            aria-label={label}
            onClick={onCopy}
        >
            <Copy size={20} />
        </button>
    );
}
