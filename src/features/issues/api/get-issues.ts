import { queryOptions, useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api-client";
import { type QueryConfig } from "@/lib/react-query";

import type { Issue } from "@/types";

export const getIssues = (): Promise<{ data: Issue[] }> => {
    return api.get("/issues");
};

export const getIssuesQueryOptions = () => {
    return queryOptions({
        queryKey: ["issues"],
        queryFn: () => getIssues(),
    });
};

type UseIssuesOptions = {
    queryConfig?: QueryConfig<typeof getIssuesQueryOptions>;
};

export const useIssues = ({ queryConfig = {} }: UseIssuesOptions = {}) => {
    return useQuery({
        ...getIssuesQueryOptions(),
        ...queryConfig,
    });
};
