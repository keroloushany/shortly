import { useCallback, useState } from "react";

function oldSchoolCopy(text: string): void {
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    try {
        textarea.select();

        if (!document.execCommand("copy")) {
            throw new Error("Failed to copy to clipboard");
        }
    } finally {
        textarea.remove();
    }
}

export function useCopyToClipboard() {
    const [state, setState] = useState<string | null>(null);

    const copyToClipboard = useCallback(async (value: string): Promise<boolean> => {
        try {
            if (!navigator.clipboard?.writeText) {
                oldSchoolCopy(value);
            } else {
                await navigator.clipboard.writeText(value);
            }

            setState(value);
            return true;
        } catch {
            try {
                oldSchoolCopy(value);
                setState(value);
                return true;
            } catch {
                return false;
            }
        }
    }, []);

    return [state, copyToClipboard] as const;
}