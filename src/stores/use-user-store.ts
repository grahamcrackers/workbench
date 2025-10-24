import { create } from "zustand";
import type { User } from "@/types";

interface UserStore {
    users: User[];
    currentUser: User | null;
    setUsers: (users: User[]) => void;
    setCurrentUser: (user: User | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
    users: [],
    currentUser: null,
    setUsers: (users) => set({ users }),
    setCurrentUser: (user) => set({ currentUser: user }),
}));
