import { useState } from "react";
import type { ComponentProps } from "react";

type PhotoProps = Omit<ComponentProps<"img">, "src" | "onError"> & {
    src?: string;
};

function LoadablePhoto(props: ComponentProps<"img">) {
    const [failed, setFailed] = useState(false);

    return failed ? null : <img {...props} onError={() => setFailed(true)} />;
}

export function Photo({ src, ...props }: PhotoProps) {
    return src ? <LoadablePhoto key={src} src={src} {...props} /> : null;
}
