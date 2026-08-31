import type { RouteCard } from "@features/Home/type";

export interface CardInstagramProps {
  routes: RouteCard[];
  isVideo?: boolean;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}