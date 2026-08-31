import type { RouteCard } from "@features/Home/type";

interface DotNavigationProps {
  routes: RouteCard[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const DotNavigation = ({ routes, activeIndex, onSelect }: DotNavigationProps) => {
  return (
    <div
      className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5"
      aria-label="Navegación de imágenes"
    >
      {routes.map((route, i) => {
        const isActive = i === activeIndex;

        return (
          <button
            key={route.key}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Ir a la imagen ${i + 1}`}
            aria-pressed={isActive}
            aria-current={isActive ? "true" : undefined}
            className={`h-2.5 w-2.5 rounded-full transition duration-200 hover:scale-125 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              isActive ? "bg-white shadow-sm shadow-white/40" : "bg-white/40 hover:bg-white/70"
            }`}
          />
        );
      })}
    </div>
  );
};
