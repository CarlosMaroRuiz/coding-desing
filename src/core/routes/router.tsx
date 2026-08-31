import { LoadSuspense } from "@core/helpers/WithSuspense";
import { PATHS } from "@core/routes/types/paths";
import { createBrowserRouter } from "react-router-dom";

export const routers = createBrowserRouter([
    {
        path: PATHS.Index,
        element: LoadSuspense(() => import("@features/Home"))
    },
    {
        path: PATHS.Brutalism,
        element: LoadSuspense(() => import("@features/Brutalism"))
    },
    {
        path: PATHS.WebWorker,
        element:LoadSuspense(() => import("@features/Index"), undefined, 3500, true)
    }
]);