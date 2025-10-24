import { Sidebar } from "@/components/layouts/sidebar";
import { Outlet } from "react-router";

// import { DashboardLayout } from "@/components/layouts";

export const ErrorBoundary = () => {
    return <div>Something went wrong!</div>;
};

export function AppRoot() {
    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <main className="flex-1 overflow-hidden">
                <Outlet />
            </main>
        </div>
    );
}

export default AppRoot;
