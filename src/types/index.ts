export const IssueStatus = {
    TODO: "todo",
    IN_PROGRESS: "in_progress",
    DONE: "done",
} as const;

export type IssueStatusType = (typeof IssueStatus)[keyof typeof IssueStatus];

export const IssuePriority = {
    LOW: "low",
    MEDIUM: "medium",
    HIGH: "high",
    URGENT: "urgent",
} as const;

export type IssuePriorityType = (typeof IssuePriority)[keyof typeof IssuePriority];

export const IssueType = {
    TASK: "task",
    BUG: "bug",
    STORY: "story",
} as const;

export type IssueTypeType = (typeof IssueType)[keyof typeof IssueType];

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

export interface Project {
    id: string;
    name: string;
    key: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Issue {
    id: string;
    projectId: string;
    title: string;
    description: string;
    status: IssueStatusType;
    priority: IssuePriorityType;
    type: IssueTypeType;
    assigneeId?: string;
    reporterId: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Comment {
    id: string;
    issueId: string;
    userId: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}
