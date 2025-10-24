import { forwardRef } from "react";
import { cn } from "@/utils/cn";

interface DropdownMenuProps {
    children: React.ReactNode;
}

function DropdownMenu({ children }: DropdownMenuProps) {
    return <div className="relative inline-block text-left">{children}</div>;
}

const DropdownMenuTrigger = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
    ({ className, children, ...props }, ref) => {
        return (
            <button ref={ref} className={cn("", className)} {...props}>
                {children}
            </button>
        );
    },
);
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

const DropdownMenuContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "ring-opacity-5 absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-md border border-gray-200 bg-white shadow-lg ring-1 ring-black focus:outline-none",
                    className,
                )}
                {...props}
            >
                <div className="py-1">{children}</div>
            </div>
        );
    },
);
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuItem = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "relative flex cursor-pointer items-center px-4 py-2 text-sm transition-colors outline-none select-none hover:bg-gray-100 focus:bg-gray-100",
                className,
            )}
            {...props}
        />
    ),
);
DropdownMenuItem.displayName = "DropdownMenuItem";

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem };
