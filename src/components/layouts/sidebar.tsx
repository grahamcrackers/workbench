import { paths } from "@/config/paths";
import { cn } from "@/utils/cn";
import { FolderKanban, LayoutDashboard, MessageCircle, Search, Settings, Users, UserStar } from "lucide-react";
import { Link, useLocation } from "react-router";

const navigation = [
    { name: "Board", href: paths.app.dashboard.getHref(), icon: LayoutDashboard },
    { name: "Projects", href: paths.app.projects.getHref(), icon: FolderKanban },
    { name: "Discussions", href: paths.app.discussions.getHref(), icon: MessageCircle },
    { name: "Users", href: paths.app.users.getHref(), icon: Users },
    { name: "Profile", href: paths.app.profile.getHref(), icon: UserStar },
    { name: "Dashboard", href: paths.app.dashboard.getHref(), icon: LayoutDashboard },
    { name: "Settings", href: paths.app.settings.getHref(), icon: Settings },
];

export function Sidebar() {
    const location = useLocation();

    return (
        <div className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
            <div className="flex h-16 items-center border-b border-gray-200 px-6">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center">
                        <img src="/favicon.svg" alt="Workbench" className="h-full w-full" />
                    </div>
                    <span className="text-lg font-semibold text-gray-900">Workbench</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-4">
                    <div className="relative">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search issues..."
                            className="w-full rounded-md border border-gray-300 bg-white py-2 pr-3 pl-10 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>

                <nav className="space-y-1">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100",
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="border-t border-gray-200 p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-600">
                        JD
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-900">John Doe</p>
                        <p className="truncate text-xs text-gray-500">john@example.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
