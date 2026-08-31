import { Bookmark, Heart, MessageCircle, Repeat2, Send } from "lucide-react";

export const FooterInstagram = () => {
  return (
    <div className="flex items-center justify-between px-4 pt-3">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Me gusta, 325 personas"
          className="group flex items-center gap-1.5 text-neutral-200 transition duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Heart className="h-6 w-6 transition-colors duration-200 group-hover:text-red-400 group-active:text-red-500" aria-hidden="true" />
          <span className="text-sm font-medium">325</span>
        </button>
        <button
          type="button"
          aria-label="Ver comentarios"
          className="text-neutral-200 transition duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Compartir"
          className="text-neutral-200 transition duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Repeat2 className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Enviar mensaje"
          className="text-neutral-200 transition duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Send className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <button
        type="button"
        aria-label="Guardar elemento"
        className="text-neutral-200 transition duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <Bookmark className="h-6 w-6 transition-colors duration-200 hover:text-yellow-300" aria-hidden="true" />
      </button>
    </div>
  );
};