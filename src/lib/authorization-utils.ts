import * as React from "react";

import type { Comment, User } from "@/types/api";

import { useUser } from "./auth";

export const ROLES = {
    ADMIN: "ADMIN",
    USER: "USER",
} as const;

type RoleTypes = (typeof ROLES)[keyof typeof ROLES];

export const POLICIES = {
    "comment:delete": (user: User, comment: Comment) => {
        if (user.role === "ADMIN") {
            return true;
        }

        if (user.role === "USER" && comment.author?.id === user.id) {
            return true;
        }

        return false;
    },
};

export const useAuthorization = () => {
    const user = useUser();

    if (!user.data) {
        throw Error("User does not exist!");
    }

    const checkAccess = React.useCallback(
        ({ allowedRoles }: { allowedRoles: RoleTypes[] }) => {
            if (allowedRoles && allowedRoles.length > 0 && user.data) {
                return allowedRoles?.includes(user.data.role);
            }

            return true;
        },
        [user.data],
    );

    return { checkAccess, role: user.data.role };
};

export type { RoleTypes };
