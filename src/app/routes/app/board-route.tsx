import { useState } from "react";
import { Header } from "@/components/layouts/header";
import { BoardColumn } from "../../../features/board/components/board-column";
import { IssueDetailDialog } from "@/features/issues/components/issue-detail-dialog";
import { CreateIssueDialog } from "@/features/issues/components/create-issue-dialog";
import { useIssueStore } from "@/stores/use-issue-store";
import { useProjectStore } from "@/stores/use-project-store";
import type { Issue } from "@/types";
import { IssueStatus } from "@/types";

export function BoardRoute() {
    const issues = useIssueStore((state) => state.issues);
    const currentProject = useProjectStore((state) => state.currentProject);
    const selectedIssue = useIssueStore((state) => state.selectedIssue);
    const setSelectedIssue = useIssueStore((state) => state.setSelectedIssue);
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

    const projectIssues = issues.filter((issue) => issue.projectId === currentProject?.id);

    const todoIssues = projectIssues.filter((issue) => issue.status === IssueStatus.TODO);
    const inProgressIssues = projectIssues.filter((issue) => issue.status === IssueStatus.IN_PROGRESS);
    const doneIssues = projectIssues.filter((issue) => issue.status === IssueStatus.DONE);

    const handleIssueClick = (issue: Issue) => {
        setSelectedIssue(issue);
    };

    const handleCloseDialog = () => {
        setSelectedIssue(null);
    };

    return (
        <div className="flex h-full flex-col">
            <Header
                title={`${currentProject?.name || "Project"} Board`}
                onCreateIssue={() => setIsCreateDialogOpen(true)}
            />

            <div className="flex-1 overflow-hidden p-6">
                <div className="grid h-full grid-cols-3 gap-4">
                    <BoardColumn
                        title="To Do"
                        status={IssueStatus.TODO}
                        issues={todoIssues}
                        onIssueClick={handleIssueClick}
                        onAddIssue={() => setIsCreateDialogOpen(true)}
                    />
                    <BoardColumn
                        title="In Progress"
                        status={IssueStatus.IN_PROGRESS}
                        issues={inProgressIssues}
                        onIssueClick={handleIssueClick}
                    />
                    <BoardColumn
                        title="Done"
                        status={IssueStatus.DONE}
                        issues={doneIssues}
                        onIssueClick={handleIssueClick}
                    />
                </div>
            </div>

            <IssueDetailDialog
                issue={selectedIssue}
                open={!!selectedIssue}
                onOpenChange={(open) => {
                    if (!open) handleCloseDialog();
                }}
            />

            <CreateIssueDialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen} />
        </div>
    );
}
