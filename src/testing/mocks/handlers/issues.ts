import { HttpResponse, http } from "msw";

import { env } from "@/config/env";

import { db } from "../db";
import { networkDelay } from "../utils";
import { ensureError } from "@/utils/ensure-error";

export const issuesHandlers = [
    http.get(`${env.API_URL}/issues`, async () => {
        await networkDelay();

        try {
            const result = db.issue.getAll();
            return HttpResponse.json({ data: result });
        } catch (err: unknown) {
            const error = ensureError(err);
            return HttpResponse.json({ message: error.message || "Server Error" }, { status: 500 });
        }
    }),
];
