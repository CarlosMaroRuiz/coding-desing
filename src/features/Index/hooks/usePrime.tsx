import { useWebWorker } from "@common/hooks/useWebWorker";
import { useEffect } from "react";

const primeWorkerPath = new URL("../primeWorker.ts", import.meta.url);

export const usePrime = (terms: number) => {
    const { data, error, isLoading, postMessage } = useWebWorker<number, Uint8Array>(primeWorkerPath);

    useEffect(() => {
        postMessage(terms);
    }, [terms, postMessage]);

    return { data, error, isLoading, postMessage };
};
