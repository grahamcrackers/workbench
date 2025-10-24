import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("cn utility", () => {
    it("merges class names correctly", () => {
        const result = cn("px-2 py-1", "px-4");
        expect(result).toBe("py-1 px-4");
    });

    it("handles conditional classes", () => {
        const isHidden = false;
        const result = cn("base-class", isHidden && "hidden", "active");
        expect(result).toBe("base-class active");
    });

    it("handles undefined and null values", () => {
        const result = cn("foo", undefined, "bar", null, "baz");
        expect(result).toBe("foo bar baz");
    });

    it("handles empty input", () => {
        const result = cn();
        expect(result).toBe("");
    });

    it("deduplicates and merges tailwind classes", () => {
        const result = cn("text-red-500", "text-blue-500");
        expect(result).toBe("text-blue-500");
    });
});
