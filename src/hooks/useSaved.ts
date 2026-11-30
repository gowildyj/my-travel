import { useEffect, useState } from "react";
import { readSaved, writeSaved } from "../services/localStorage";

export function useSaved<T>(key: string, initial: T) {
    const [value, setValue] = useState(() => readSaved(key, initial));

    useEffect(() => writeSaved(key, value), [key, value]);

    return [value, setValue] as const;
}
