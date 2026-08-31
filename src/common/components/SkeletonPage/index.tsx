import cosmosAnim from "@assets/lotties/Cosmos.json";
import { Lottie, type LottieHandle } from "lottie-react";
import { useRef } from "react";

export const SkeletonPage = () => {
    const lottieRef = useRef<LottieHandle>(null);

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center gap-3">
            <Lottie
                src={cosmosAnim}
                lottieRef={lottieRef}
                loop={false}
                speed={1}
                style={{ width: 208, height: 208 }}
                subscriptions={{
                    ready: () => lottieRef.current?.play(),
                }}
            />
            <p className="font-mono text-sm font-semibold text-gray-700">Cargando :3 </p>
        </div>
    );
};