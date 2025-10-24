import { Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserStore } from "@/stores/use-user-store";

interface HeaderProps {
    title: string;
    onCreateIssue?: () => void;
}

export function Header({ title, onCreateIssue }: HeaderProps) {
    const users = useUserStore((state) => state.users);

    return (
        <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
            <h1 className="text-xl font-semibold text-gray-900">{title}</h1>

            <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                    {users.slice(0, 4).map((user) => (
                        <Avatar key={user.id} className="h-8 w-8 border-2 border-white">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>
                                {user.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </AvatarFallback>
                        </Avatar>
                    ))}
                </div>

                <Button variant="ghost" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                </Button>

                {onCreateIssue && (
                    <Button onClick={onCreateIssue} size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Create Issue
                    </Button>
                )}
            </div>
        </div>
    );
}
