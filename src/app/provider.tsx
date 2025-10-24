import { ThemeProvider } from "@/components/theme-provider";
import { Notifications } from "@/components/ui/notifications";
import { Spinner } from "@/components/ui/spinner";
import { AuthLoader } from "@/lib/auth";
import { mockIssues, mockProjects, mockUsers } from "@/lib/mock-data";
import { queryConfig } from "@/lib/react-query";
import { useIssueStore } from "@/stores/use-issue-store";
import { useProjectStore } from "@/stores/use-project-store";
import { useUserStore } from "@/stores/use-user-store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Suspense, useEffect, useState, type PropsWithChildren } from "react";
import { HelmetProvider } from "react-helmet-async";

function DataInitializer({ children }: { children: React.ReactNode }) {
    const setProjects = useProjectStore((state) => state.setProjects);
    const setCurrentProject = useProjectStore((state) => state.setCurrentProject);
    const setIssues = useIssueStore((state) => state.setIssues);
    const setUsers = useUserStore((state) => state.setUsers);
    const setCurrentUser = useUserStore((state) => state.setCurrentUser);

    useEffect(() => {
        setProjects(mockProjects);
        setCurrentProject(mockProjects[0]);
        setIssues(mockIssues);
        setUsers(mockUsers);
        setCurrentUser(mockUsers[0]);
    }, [setProjects, setCurrentProject, setIssues, setUsers, setCurrentUser]);

    return <>{children}</>;
}

export function AppProvider({ children }: PropsWithChildren) {
    const [queryClient] = useState(() => new QueryClient({ defaultOptions: queryConfig }));
    return (
        <Suspense
            fallback={
                <div className="flex h-screen w-screen items-center justify-center">
                    <Spinner size="xl" />
                </div>
            }
        >
            <HelmetProvider>
                <QueryClientProvider client={queryClient}>
                    <ThemeProvider>
                        <AuthLoader
                            renderLoading={() => (
                                <div className="flex h-screen w-screen items-center justify-center">
                                    <Spinner size="xl" />
                                </div>
                            )}
                        >
                            <DataInitializer>{children}</DataInitializer>
                        </AuthLoader>
                        <Notifications />
                    </ThemeProvider>
                    {import.meta.env.DEV && <ReactQueryDevtools />}
                </QueryClientProvider>
            </HelmetProvider>
        </Suspense>
    );
}
