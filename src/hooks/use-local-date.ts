"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => { };

function format(iso: string, withTime: boolean, timeZone?: string): string {
    return new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        ...(withTime ? { timeStyle: "short" } : {}),
        timeZone,
    }).format(new Date(iso));
}

export function useLocalDate(iso: string, withTime = false) {
    const text = useSyncExternalStore(
        subscribe,
        () => format(iso, withTime),
        () => format(iso, withTime, "UTC"),
    );

    const title = useSyncExternalStore(
        subscribe,
        () =>
            new Intl.DateTimeFormat("en", {
                dateStyle: "full",
                timeStyle: "long",
            }).format(new Date(iso)),
        () => new Date(iso).toUTCString(),
    );

    return { text, title };
}