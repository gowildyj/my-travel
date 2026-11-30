import { ArrowLeft } from "lucide-react";

type PageHeaderProps = {
    title: string;
    onBack: () => void;
};

export function PageHeader({ title, onBack }: PageHeaderProps) {
    return (
        <>
            <button className="back-link" onClick={onBack}>
                <ArrowLeft size={19} /> 여행 관리
            </button>
            <div className="page-heading compact">
                <h1>{title}</h1>
            </div>
        </>
    );
}
