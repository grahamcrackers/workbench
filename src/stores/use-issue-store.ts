import { create } from "zustand";
import type { Issue, IssueStatusType } from "@/types";

interface IssueStore {
    issues: Issue[];
    selectedIssue: Issue | null;
    setIssues: (issues: Issue[]) => void;
    setSelectedIssue: (issue: Issue | null) => void;
    addIssue: (issue: Issue) => void;
    updateIssue: (id: string, updates: Partial<Issue>) => void;
    deleteIssue: (id: string) => void;
    updateIssueStatus: (id: string, status: IssueStatusType) => void;
}

export const useIssueStore = create<IssueStore>((set) => ({
    issues: [],
    selectedIssue: null,
    setIssues: (issues) => set({ issues }),
    setSelectedIssue: (issue) => set({ selectedIssue: issue }),
    addIssue: (issue) => set((state) => ({ issues: [...state.issues, issue] })),
    updateIssue: (id, updates) =>
        set((state) => ({
            issues: state.issues.map((issue) =>
                issue.id === id ? { ...issue, ...updates, updatedAt: new Date() } : issue,
            ),
        })),
    deleteIssue: (id) => set((state) => ({ issues: state.issues.filter((issue) => issue.id !== id) })),
    updateIssueStatus: (id, status) =>
        set((state) => ({
            issues: state.issues.map((issue) =>
                issue.id === id ? { ...issue, status, updatedAt: new Date() } : issue,
            ),
        })),
}));
