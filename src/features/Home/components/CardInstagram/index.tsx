import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCarousel } from "../../hooks/useCarousel";
import { FooterInstagram } from "./Footer";
import { HeaderInstagram } from "./Header";
import { ImageStage } from "./ImageStage";
import { PeekCard } from "./PeekCard";
import { type CardInstagramProps } from "./types";

const CardInstagram = ({ routes }: CardInstagramProps) => {
  const navigate = useNavigate();
  const [direction, setDirection] = useState<1 | -1>(1);
  const {
    activeIndex,
    current,
    prevItem,
    nextItem,
    goToPrev,
    goToNext,
    goTo,
  } = useCarousel(routes);

  const handlePrev = () => {
    setDirection(-1);
    goToPrev();
  };

  const handleNext = () => {
    setDirection(1);
    goToNext();
  };

  const handleSelect = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    goTo(index);
  };

  return (
    <div className="relative flex w-full max-w-3xl items-center justify-center py-10">
      <PeekCard item={prevItem} side="left" direction={direction} onClick={handlePrev} />

      <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-2xl border border-neutral-800 bg-black text-white">
        <HeaderInstagram name={current.key} />

        <ImageStage
          current={current}
          routes={routes}
          activeIndex={activeIndex}
          direction={direction}
          onOpen={() => navigate(current.path)}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelect={handleSelect}
        />

        <FooterInstagram />

        <p className="px-4 pb-4 pt-2 text-[15px] leading-snug">
          <span className="font-semibold">{current.key}</span>{" "}
          <span className="text-neutral-200">This is such a cool gallery! 💗</span>
        </p>
      </div>

      <PeekCard item={nextItem} side="right" direction={direction} onClick={handleNext} />
    </div>
  );
};

export default CardInstagram;