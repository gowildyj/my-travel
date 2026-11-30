import { Check } from "lucide-react";

export function Toast({ toast }: { toast: string }) {
    return (
        <div className="toast" role="status">
            <Check size={18} />
            {toast}
        </div>
    );
}
