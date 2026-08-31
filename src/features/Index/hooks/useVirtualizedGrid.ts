import { useEffect, useRef, useState } from "react";

const getColumnCount = (width: number) => {
    if (width >= 1024) {
        return 8;
    }

    if (width >= 768) {
        return 6;
    }

    if (width >= 640) {
        return 4;
    }

    return 2;
};

export const useVirtualizedGrid = (itemCount: number) => {
    const [columnCount, setColumnCount] = useState(2);
    const [scrollTop, setScrollTop] = useState(0);
    const [viewportHeight, setViewportHeight] = useState(600);
    const listParentRef = useRef<HTMLDivElement>(null);
    const rowCount = Math.ceil(itemCount / columnCount);
    const rowHeight = 52;
    const overscan = 8;
    const firstVisibleRow = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const lastVisibleRow = Math.min(
        rowCount,
        Math.ceil((scrollTop + viewportHeight) / rowHeight) + overscan,
    );
    const virtualRows = Array.from(
        { length: Math.max(0, lastVisibleRow - firstVisibleRow) },
        (_, index) => {
            const rowIndex = firstVisibleRow + index;
            return { index: rowIndex, key: rowIndex, start: rowIndex * rowHeight };
        },
    );

    useEffect(() => {
        const scrollElement = listParentRef.current;
        if (!scrollElement) {
            return;
        }

        const updateScrollPosition = () => setScrollTop(scrollElement.scrollTop);
        const updateViewportHeight = () => setViewportHeight(scrollElement.clientHeight);

        updateScrollPosition();
        updateViewportHeight();
        scrollElement.addEventListener("scroll", updateScrollPosition, { passive: true });
        window.addEventListener("resize", updateViewportHeight);

        return () => {
            scrollElement.removeEventListener("scroll", updateScrollPosition);
            window.removeEventListener("resize", updateViewportHeight);
        };
    }, []);

    useEffect(() => {
        const updateColumnCount = () => {
            setColumnCount(getColumnCount(window.innerWidth));
        };

        updateColumnCount();
        window.addEventListener("resize", updateColumnCount);
        return () => window.removeEventListener("resize", updateColumnCount);
    }, []);

    return { columnCount, listParentRef, totalSize: rowCount * rowHeight, virtualRows };
};
