import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Photo } from "../common/Photo";

type DetailLayoutProps = {
    title: string;
    image?: string;
    tag?: string;
    onClose: () => void;
    children: ReactNode;
};

export function DetailLayout({
    title,
    image,
    tag,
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
                <header className="detail-header">
                    {image && (
                        <div className="detail-cover">
                            <Photo src={image} alt="" />
                        </div>
                    )}
                    <div className="detail-toolbar">
                        {tag && <span className="detail-tag">{tag}</span>}
                        <button
                            ref={close}
                            className="icon-button detail-close"
                            aria-label="닫기"
                            onClick={onClose}
                        >
                            <span>
                                <X size={18} />
                            </span>
                        </button>
                    </div>
                </header>
                <div className="detail-content">{children}</div>
            </section>
        </div>
    );
}
