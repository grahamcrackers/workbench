import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { BoardView } from "@/features/board/components/board-view";
import { ProjectsList } from "@/features/projects/components/projects-list";
import { SettingsPage } from "@/features/settings/components/settings-page";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                index: true,
                element: <BoardView />,
            },
            {
                path: "projects",
                element: <ProjectsList />,
            },
            {
                path: "settings",
                element: <SettingsPage />,
            },
        ],
    },
]);
