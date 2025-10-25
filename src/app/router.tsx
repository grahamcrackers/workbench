import { paths } from "@/config/paths";
import { ProjectsList } from "@/features/projects/components/projects-list";
import { SettingsPage } from "@/features/settings/components/settings-page";
import { useQueryClient, type QueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { default as AppRoot, ErrorBoundary as AppRootErrorBoundary } from "./routes/app/root";
import { ProtectedRoute } from "@/lib/auth";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const convert = (queryClient: QueryClient) => (m: any) => {
    const { clientLoader, clientAction, default: Component, ...rest } = m;
    return {
        ...rest,
        loader: clientLoader?.(queryClient),
        action: clientAction?.(queryClient),
        Component,
    };
};

// eslint-disable-next-line react-refresh/only-export-components
export const createAppRouter = (queryClient: QueryClient) => {
    return createBrowserRouter([
        {
            path: paths.home.path,
            lazy: () => import("./routes/landing").then(convert(queryClient)),
        },
        {
            path: paths.auth.register.path,
            lazy: () => import("./routes/auth/register").then(convert(queryClient)),
        },
        {
            path: paths.auth.login.path,
            lazy: () => import("./routes/auth/login").then(convert(queryClient)),
        },
        {
            path: paths.app.root.path,
            element: (
                <ProtectedRoute>
                    <AppRoot />
                </ProtectedRoute>
            ),
            ErrorBoundary: AppRootErrorBoundary,
            children: [
                {
                    index: true,
                    lazy: async () => {
                        const { BoardRoute } = await import("./routes/app/board-route");
                        return {
                            Component: BoardRoute,
                        };
                    },
                },
                {
                    path: paths.app.projects.path,
                    element: <ProjectsList />,
                },
                {
                    path: paths.app.settings.path,
                    element: <SettingsPage />,
                },
            ],
        },
        {
            path: "*",
            lazy: () => import("./routes/not-found").then(convert(queryClient)),
        },
    ]);
};

export const AppRouter = () => {
    const queryClient = useQueryClient();

    const router = useMemo(() => createAppRouter(queryClient), [queryClient]);

    return <RouterProvider router={router} />;
};
