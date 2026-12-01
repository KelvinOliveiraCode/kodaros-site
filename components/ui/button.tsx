import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/components/cn";

const buttonVariants = cva(
  "inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-card border border-transparent px-5 py-3 font-mono text-[0.8125rem] font-semibold leading-tight tracking-[-0.04em] transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border-fg bg-fg text-ink hover:border-muted hover:bg-muted",
        secondary: "border-line bg-transparent text-fg hover:border-accent",
        cta: "rounded-full border-fg bg-fg px-6 text-ink hover:border-muted hover:bg-muted",
        ghost: "border-transparent bg-transparent text-muted hover:text-fg",
      },
      size: {
        default: "",
        sm: "min-h-[40px] px-4",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);

Button.displayName = "Button";

export { buttonVariants };
