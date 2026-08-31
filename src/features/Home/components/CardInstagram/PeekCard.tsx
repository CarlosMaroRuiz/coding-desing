import { type RouteCard } from "@features/Home/type";
import { motion } from "framer-motion";

interface PeekCardProps {
  item: RouteCard;
  side: "left" | "right";
  direction?: 1 | -1;
  onClick: () => void;
}

export const PeekCard = ({ item, side, direction = 1, onClick }: PeekCardProps) => {
  const isLeft = side === "left";
  const isActiveSide = direction === 1 ? !isLeft : isLeft;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Ver previsualización de ${item.key}`}
      initial={{ opacity: 0.2, x: isLeft ? -6 : 6, scale: 0.98 }}
      animate={{
        opacity: isActiveSide ? 0.62 : 0.38,
        x: isActiveSide ? direction * 8 : 0,
        scale: isActiveSide ? 1.01 : 1,
      }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      whileHover={{ scale: isActiveSide ? 1.03 : 1.02, opacity: 0.72 }}
      whileTap={{ scale: 0.98 }}
      className={`absolute z-0 hidden h-64 w-40 overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:block ${
        isLeft ? "left-0" : "right-0"
      }`}
    >
      <img src={item.caratula} alt={item.key} className="h-full w-full object-cover" />
    </motion.button>
  );
};
