import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useUserStore } from "@/stores/use-user-store";
import type { Issue } from "@/types";
import { IssuePriority, IssueType } from "@/types";
import { Bug, CheckSquare } from "lucide-react";

interface IssueCardProps {
    issue: Issue;
    onClick: () => void;
}

const getIssueTypeIcon = (type: string) => {
    if (type === IssueType.BUG) return <Bug className="h-4 w-4 text-red-500" />;
    if (type === IssueType.STORY) return <CheckSquare className="h-4 w-4 text-green-500" />;
    return <CheckSquare className="h-4 w-4 text-blue-500" />;
};

const getPriorityColor = (priority: string) => {
    if (priority === IssuePriority.URGENT) return "destructive";
    if (priority === IssuePriority.HIGH) return "warning";
    if (priority === IssuePriority.MEDIUM) return "info";
    return "secondary";
};

export function IssueCard({ issue, onClick }: IssueCardProps) {
    const users = useUserStore((state) => state.users);
    const assignee = users.find((u) => u.id === issue.assigneeId);

    return (
        <Card className="cursor-pointer p-3 transition-shadow hover:shadow-md" onClick={onClick}>
            <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-sm font-medium text-gray-900">{issue.title}</h3>
                    {getIssueTypeIcon(issue.type)}
                </div>

                {issue.description && <p className="line-clamp-2 text-xs text-gray-500">{issue.description}</p>}

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Badge variant={getPriorityColor(issue.priority)} className="text-xs">
                            {issue.priority}
                        </Badge>
                    </div>

                    {assignee && (
                        <Avatar className="h-6 w-6">
                            <AvatarImage src={assignee.avatar} alt={assignee.name} />
                            <AvatarFallback className="text-xs">
                                {assignee.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </AvatarFallback>
                        </Avatar>
                    )}
                </div>
            </div>
        </Card>
    );
}
