export const paths = {
    home: {
        path: "/",
        getHref: () => "/",
    },

    auth: {
        register: {
            path: "/auth/register",
            getHref: (redirectTo?: string | null | undefined) =>
                `/auth/register${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
        },
        login: {
            path: "/auth/login",
            getHref: (redirectTo?: string | null | undefined) =>
                `/auth/login${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
        },
    },

    app: {
        root: {
            path: "/app",
            getHref: () => "/app",
        },
        dashboard: {
            path: "/app/dashboard",
            getHref: () => "/app/dashboard",
        },
        projects: {
            path: "projects",
            getHref: () => "/app/projects",
        },
        settings: {
            path: "settings",
            getHref: () => "/app/settings",
        },
        discussions: {
            path: "discussions",
            getHref: () => "/app/discussions",
        },
        discussion: {
            path: "discussions/:discussionId",
            getHref: (id: string) => `/app/discussions/${id}`,
        },
        users: {
            path: "users",
            getHref: () => "/app/users",
        },
        profile: {
            path: "profile",
            getHref: () => "/app/profile",
        },
    },
} as const;
