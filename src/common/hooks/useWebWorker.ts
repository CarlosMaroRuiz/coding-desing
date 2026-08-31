import { useCallback, useEffect, useRef, useState } from "react";

type WebWorkerState<TOutput> = {
    data: TOutput | null;
    error: Error | null;
    isLoading: boolean;
};

export const useWebWorker = <TInput = unknown, TOutput = unknown>(workerPath: URL) => {
    const workerRef = useRef<Worker | null>(null);
    const [state, setState] = useState<WebWorkerState<TOutput>>({
        data: null,
        error: null,
        isLoading: false,
    });

    useEffect(() => {
        const worker = new Worker(workerPath, { type: "module" });
        workerRef.current = worker;

        worker.onmessage = (event: MessageEvent<TOutput>) => {
            setState({ data: event.data, error: null, isLoading: false });
        };
        worker.onerror = (event) => {
            setState({
                data: null,
                error: new Error(event.message || "Web Worker error"),
                isLoading: false,
            });
        };

        return () => {
            worker.terminate();
            workerRef.current = null;
        };
    }, [workerPath]);

    const postMessage = useCallback((message: TInput, transfer?: Transferable[]) => {
        if (!workerRef.current) {
            return;
        }

        setState((current) => ({ ...current, error: null, isLoading: true }));
        workerRef.current.postMessage(message, transfer ?? []);
    }, []);

    return { ...state, postMessage };
};
