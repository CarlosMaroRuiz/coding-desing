import type { RouteCard } from "@features/Home/type";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import { DotNavigation } from "./DotNavigation";

interface ImageStageProps {
  current: RouteCard;
  routes: RouteCard[];
  activeIndex: number;
  direction: 1 | -1;
  onOpen: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export const ImageStage = ({
  current,
  routes,
  activeIndex,
  direction,
  onOpen,
  onPrev,
  onNext,
  onSelect,
}: ImageStageProps) => {
  return (
    <div className="relative aspect-4/5 w-full overflow-hidden bg-neutral-900">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Abrir ${current.key}`}
        className="block h-full w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={current.key}
            src={current.caratula}
            alt={current.key}
            className="h-full w-full object-cover"
            loading="lazy"
            initial={{ opacity: 0, scale: 1.04, x: direction * 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.02, x: direction * -18 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          />
        </AnimatePresence>
      </button>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-linear-to-r from-black/70 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-linear-to-l from-black/70 to-transparent" />

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Reproducir ${current.key}`}
        className="absolute left-1/2 top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white shadow-lg shadow-black/30 backdrop-blur-sm transition duration-200 hover:scale-105 hover:bg-black/65 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <Play className="h-5 w-5 fill-white text-white" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onPrev}
        aria-label={`Ver imagen anterior: ${current.key}`}
        className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white/90 shadow-md shadow-black/20 transition duration-200 hover:scale-105 hover:bg-black/60 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Ver imagen siguiente: ${current.key}`}
        className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white/90 shadow-md shadow-black/20 transition duration-200 hover:scale-105 hover:bg-black/60 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <DotNavigation routes={routes} activeIndex={activeIndex} onSelect={onSelect} />
    </div>
  );
};
