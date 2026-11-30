import { Copy } from "lucide-react";
import { phrases } from "../data/yantai/phrases";

export function PhrasesPage({ copy }: { copy: (text: string) => void }) {
    return (
        <div className="phrase-list">
            {phrases.map((item) => (
                <article className="phrase-card" key={item.cn}>
                    <p>{item.ko}</p>
                    <div className="phrase-chinese">
                        <h2 lang="zh-CN">{item.cn}</h2>
                        <button
                            className="icon-button"
                            aria-label="중국어 복사"
                            onClick={() => copy(item.cn)}
                        >
                            <Copy size={20} />
                        </button>
                    </div>
                    <span>{item.pinyin}</span>
                </article>
            ))}
        </div>
    );
}
