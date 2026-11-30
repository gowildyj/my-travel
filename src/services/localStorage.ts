export function readSaved<T>(key: string, initial: T): T {
    try {
        const saved = localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
        return initial;
    }
}

export function writeSaved<T>(key: string, value: T) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        console.warn("로컬 데이터 저장 실패:", key);
    }
}
