import { useState } from "react";
import { nanoid } from "nanoid";
import { Dialog, DialogContent, DialogClose, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { IssueStatus, IssuePriority, IssueType } from "@/types";
import { useIssueStore } from "@/stores/use-issue-store";
import { useProjectStore } from "@/stores/use-project-store";
import { useUserStore } from "@/stores/use-user-store";

interface CreateIssueDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CreateIssueDialog({ open, onOpenChange }: CreateIssueDialogProps) {
    const addIssue = useIssueStore((state) => state.addIssue);
    const currentProject = useProjectStore((state) => state.currentProject);
    const users = useUserStore((state) => state.users);
    const currentUser = useUserStore((state) => state.currentUser);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState<string>(IssueType.TASK);
    const [priority, setPriority] = useState<string>(IssuePriority.MEDIUM);
    const [assigneeId, setAssigneeId] = useState<string>("");

    const handleCreate = () => {
        if (!title.trim() || !currentProject) return;

        addIssue({
            id: nanoid(),
            projectId: currentProject.id,
            title,
            description,
            status: IssueStatus.TODO,
            priority: priority as (typeof IssuePriority)[keyof typeof IssuePriority],
            type: type as (typeof IssueType)[keyof typeof IssueType],
            assigneeId: assigneeId || undefined,
            reporterId: currentUser?.id || "1",
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        setTitle("");
        setDescription("");
        setType(IssueType.TASK);
        setPriority(IssuePriority.MEDIUM);
        setAssigneeId("");
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogClose />
                <DialogHeader>
                    <DialogTitle>Create New Issue</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Title *</label>
                        <Input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter issue title..."
                            autoFocus
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Description</label>
                        <Textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add a description..."
                            rows={6}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Type</label>
                            <Select value={type} onChange={(e) => setType(e.target.value)}>
                                <option value={IssueType.TASK}>Task</option>
                                <option value={IssueType.BUG}>Bug</option>
                                <option value={IssueType.STORY}>Story</option>
                            </Select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Priority</label>
                            <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                                <option value={IssuePriority.LOW}>Low</option>
                                <option value={IssuePriority.MEDIUM}>Medium</option>
                                <option value={IssuePriority.HIGH}>High</option>
                                <option value={IssuePriority.URGENT}>Urgent</option>
                            </Select>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Assignee</label>
                        <Select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
                            <option value="">Unassigned</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </Select>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleCreate} disabled={!title.trim()}>
                            Create Issue
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
