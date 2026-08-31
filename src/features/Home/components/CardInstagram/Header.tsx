import { MoreHorizontal } from "lucide-react";

interface HeaderInstagramProps {
  name: string;
}

export const HeaderInstagram = ({ name }: HeaderInstagramProps) => {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black" aria-hidden="true">
          <span className="text-sm font-bold">F</span>
        </div>
        <span className="text-[15px] font-semibold">{name}</span>
      </div>
      <button
        type="button"
        aria-label={`Más opciones para ${name}`}
        className="rounded-full p-1 text-neutral-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
};