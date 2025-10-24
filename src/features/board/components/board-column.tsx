import { Plus } from "lucide-react";
import type { Issue, IssueStatusType } from "@/types";
import { IssueCard } from "./issue-card";
import { cn } from "@/utils/cn";

interface BoardColumnProps {
    title: string;
    status: IssueStatusType;
    issues: Issue[];
    onIssueClick: (issue: Issue) => void;
    onAddIssue?: () => void;
}

const getColumnColor = (status: IssueStatusType) => {
    if (status === "todo") return "bg-gray-100 border-gray-300";
    if (status === "in_progress") return "bg-blue-50 border-blue-300";
    return "bg-green-50 border-green-300";
};

export function BoardColumn({ title, status, issues, onIssueClick, onAddIssue }: BoardColumnProps) {
    return (
        <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
            <div className={cn("flex items-center justify-between border-b p-3", getColumnColor(status))}>
                <div className="flex items-center gap-2">
                    <h2 className="font-semibold text-gray-900">{title}</h2>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-xs font-medium text-gray-600">
                        {issues.length}
                    </span>
                </div>
                {onAddIssue && (
                    <button onClick={onAddIssue} className="rounded p-1 transition-colors hover:bg-gray-200">
                        <Plus className="h-4 w-4 text-gray-600" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto p-3">
                <div className="space-y-3">
                    {issues.map((issue) => (
                        <IssueCard key={issue.id} issue={issue} onClick={() => onIssueClick(issue)} />
                    ))}
                </div>
            </div>
        </div>
    );
}
