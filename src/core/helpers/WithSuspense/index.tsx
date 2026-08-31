import { SkeletonPage } from "@common/components/SkeletonPage";
import { lazy, Suspense, type ComponentType, type ReactNode } from "react";

export const LoadSuspense = (
    importFn: () => Promise<{ default: ComponentType }>,
    fallback: ReactNode = <SkeletonPage />,
    extraTime = 3000,
    isExtraTime = false
): ReactNode => {
    const LazyComponent = lazy(async () => {
        const module = await importFn();
        if (isExtraTime) {
            await new Promise<void>((resolve) => window.setTimeout(resolve, extraTime));
        }
        return module;
    });

    return (
        <Suspense fallback={fallback}>
            <LazyComponent />
        </Suspense>
    );
};