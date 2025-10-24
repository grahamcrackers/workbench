import { cva } from "class-variance-authority";

export const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
    {
        variants: {
            variant: {
                default: "border-transparent bg-gray-900 text-gray-50",
                secondary: "border-transparent bg-gray-100 text-gray-900",
                destructive: "border-transparent bg-red-500 text-gray-50",
                outline: "text-gray-950 border-gray-200",
                success: "border-transparent bg-green-500 text-white",
                warning: "border-transparent bg-yellow-500 text-white",
                info: "border-transparent bg-blue-500 text-white",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);
