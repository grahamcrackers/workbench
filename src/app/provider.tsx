import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme-provider";
import { useProjectStore } from "@/stores/use-project-store";
import { useIssueStore } from "@/stores/use-issue-store";
import { useUserStore } from "@/stores/use-user-store";
import { mockProjects, mockIssues, mockUsers } from "@/lib/mock-data";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
            refetchOnWindowFocus: false,
        },
    },
});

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

export function AppProvider({ children }: { children: React.ReactNode }) {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <DataInitializer>{children}</DataInitializer>
            </ThemeProvider>
        </QueryClientProvider>
    );
}
