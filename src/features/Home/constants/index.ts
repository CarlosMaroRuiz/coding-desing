import type { KeyRoutes } from "@core/routes/types/KeyRoutes";
import  { PATHS} from "@core/routes/types/paths";
import { type RouteCard } from "../type/index";

 const COVER_IMAGES: Record<KeyRoutes, string> = {
  Brutalism: 'https://99designs-blog.imgix.net/blog/wp-content/uploads/2021/06/Brutalism-in-design.jpg?auto=format&q=60&w=1600&h=938&fit=crop&crop=faces',
  Index: 'https://img.icons8.com/clouds/1200/react.jpg',
  WebWorker: 'https://www.react-sync.com/_next/image?url=%2Flanding-logo-v3.webp&w=3840&q=75',
};


export const ROUTE_CARDS: RouteCard[] = (Object.keys(PATHS) as KeyRoutes[]).map((key) => ({
  key,
  path: PATHS[key],
  caratula: COVER_IMAGES[key],
}));