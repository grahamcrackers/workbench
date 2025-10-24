import { useState } from "react";
import { Trash2, User, Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogClose, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Issue } from "@/types";
import { IssueStatus, IssuePriority } from "@/types";
import { useIssueStore } from "@/stores/use-issue-store";
import { useUserStore } from "@/stores/use-user-store";

interface IssueDetailDialogProps {
    issue: Issue | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function IssueDetailDialog({ issue, open, onOpenChange }: IssueDetailDialogProps) {
    const updateIssue = useIssueStore((state) => state.updateIssue);
    const deleteIssue = useIssueStore((state) => state.deleteIssue);
    const users = useUserStore((state) => state.users);

    const [title, setTitle] = useState(issue?.title || "");
    const [description, setDescription] = useState(issue?.description || "");

    if (!issue) return null;

    const assignee = users.find((u) => u.id === issue.assigneeId);
    const reporter = users.find((u) => u.id === issue.reporterId);

    const handleSave = () => {
        updateIssue(issue.id, { title, description });
    };

    const handleStatusChange = (status: string) => {
        updateIssue(issue.id, { status: status as typeof issue.status });
    };

    const handlePriorityChange = (priority: string) => {
        updateIssue(issue.id, { priority: priority as typeof issue.priority });
    };

    const handleAssigneeChange = (assigneeId: string) => {
        updateIssue(issue.id, { assigneeId });
    };

    const handleDelete = () => {
        deleteIssue(issue.id);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
                <DialogClose />
                <DialogHeader>
                    <div className="flex items-start justify-between">
                        <DialogTitle>Issue Details</DialogTitle>
                        <Button variant="ghost" size="icon" onClick={handleDelete}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                    </div>
                </DialogHeader>

                <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-6">
                        <div className="col-span-2 space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Title</label>
                                <Input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    onBlur={handleSave}
                                    className="text-lg font-semibold"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Description</label>
                                <Textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    onBlur={handleSave}
                                    rows={8}
                                    placeholder="Add a description..."
                                />
                            </div>

                            <div>
                                <h3 className="mb-3 text-sm font-medium text-gray-700">Activity</h3>
                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>U</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <Textarea placeholder="Add a comment..." rows={3} className="text-sm" />
                                            <Button size="sm" className="mt-2">
                                                Save
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Status</label>
                                <Select value={issue.status} onChange={(e) => handleStatusChange(e.target.value)}>
                                    <option value={IssueStatus.TODO}>To Do</option>
                                    <option value={IssueStatus.IN_PROGRESS}>In Progress</option>
                                    <option value={IssueStatus.DONE}>Done</option>
                                </Select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Priority</label>
                                <Select value={issue.priority} onChange={(e) => handlePriorityChange(e.target.value)}>
                                    <option value={IssuePriority.LOW}>Low</option>
                                    <option value={IssuePriority.MEDIUM}>Medium</option>
                                    <option value={IssuePriority.HIGH}>High</option>
                                    <option value={IssuePriority.URGENT}>Urgent</option>
                                </Select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Type</label>
                                <Badge>{issue.type}</Badge>
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <User className="h-4 w-4" />
                                    Assignee
                                </label>
                                <Select
                                    value={issue.assigneeId || ""}
                                    onChange={(e) => handleAssigneeChange(e.target.value)}
                                >
                                    <option value="">Unassigned</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name}
                                        </option>
                                    ))}
                                </Select>
                                {assignee && (
                                    <div className="mt-2 flex items-center gap-2">
                                        <Avatar className="h-6 w-6">
                                            <AvatarImage src={assignee.avatar} alt={assignee.name} />
                                            <AvatarFallback className="text-xs">
                                                {assignee.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm text-gray-600">{assignee.name}</span>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <User className="h-4 w-4" />
                                    Reporter
                                </label>
                                {reporter && (
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-6 w-6">
                                            <AvatarImage src={reporter.avatar} alt={reporter.name} />
                                            <AvatarFallback className="text-xs">
                                                {reporter.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm text-gray-600">{reporter.name}</span>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <Calendar className="h-4 w-4" />
                                    Created
                                </label>
                                <p className="text-sm text-gray-600">{issue.createdAt.toLocaleDateString()}</p>
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <Calendar className="h-4 w-4" />
                                    Updated
                                </label>
                                <p className="text-sm text-gray-600">{issue.updatedAt.toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
