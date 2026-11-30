import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Photo } from "../common/Photo";

type DetailLayoutProps = {
    title: string;
    image?: string;
    onClose: () => void;
    children: ReactNode;
};

export function DetailLayout({
    title,
    image,
    onClose,
    children,
}: DetailLayoutProps) {
    const close = useRef<HTMLButtonElement>(null);
    const detail = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        detail.current?.scrollTo(0, 0);
        close.current?.focus({ preventScroll: true });
    }, [title]);

    return (
        <div className="overlay detail-overlay">
            <section
                ref={detail}
                className="detail-sheet"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onKeyDown={(event) => {
                    if (event.key === "Escape") onClose();
                }}
            >
                <div className="detail-toolbar">
                    <button
                        ref={close}
                        className="icon-button"
                        aria-label="닫기"
                        onClick={onClose}
                    >
                        <X size={24} />
                    </button>
                </div>
                {image && (
                    <div className="detail-cover">
                        <Photo src={image} alt="" />
                    </div>
                )}
                <div className="detail-content">{children}</div>
            </section>
        </div>
    );
}
