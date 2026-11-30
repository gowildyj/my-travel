import { ArrowLeft } from "lucide-react";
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
    const back = useRef<HTMLButtonElement>(null);
    const detail = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        detail.current?.scrollTo(0, 0);
        back.current?.focus({ preventScroll: true });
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
                    <button ref={back} className="back-link" onClick={onClose}>
                        <ArrowLeft size={21} /> 뒤로가기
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
