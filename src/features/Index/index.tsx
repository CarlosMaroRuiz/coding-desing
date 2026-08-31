import { usePrime } from "./hooks/usePrime";
import { useVirtualizedGrid } from "./hooks/useVirtualizedGrid";

const Index = () => {
    const itemCount = 1_000_000;
    const { data: primeSequence } = usePrime(itemCount);
    const { columnCount, listParentRef, totalSize, virtualRows } = useVirtualizedGrid(itemCount);

    return (
        <div className="min-h-screen bg-stone-100 p-8 text-black font-mono">
            <header className="mb-8 border-b-4 border-black pb-4">
                <h1 className="text-4xl font-extrabold uppercase tracking-tight">
                    Brutalism Demo Page
                </h1>
                <p className="mt-2 font-semibold text-gray-700">
                    Carga completada. Números clasificados: <span className="underline">{primeSequence ? "Listos" : "Calculando..."}</span>
                </p>
            </header>

            <main ref={listParentRef} className="h-[calc(100vh-220px)] overflow-y-scroll">
                <div className="relative w-full" style={{ height: totalSize }}>
                    {virtualRows.map((virtualRow) => (
                        <div
                            key={virtualRow.key}
                            className="absolute left-0 top-0 grid w-full grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
                            style={{ transform: `translateY(${virtualRow.start}px)` }}
                        >
                            {Array.from({ length: columnCount }, (_, columnIndex) => {
                                const itemIndex = virtualRow.index * columnCount + columnIndex;
                                const number = itemIndex + 1;
                                if (number > itemCount) {
                                    return null;
                                }

                                const isPrime = primeSequence?.[number] === 1;
                                const value = primeSequence ? (isPrime ? "Primo" : "No primo") : "Calculando...";

                                return (
                                <div
                                    key={itemIndex}
                                    className={`border-2 border-black p-2 text-xs font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 ${isPrime ? "bg-yellow-300" : "bg-rose-300"}`}
                                >
                                    Número {number}: {value}
                                </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Index;