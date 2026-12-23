import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-[44px] px-6 py-3",
  {
    variants: {
      variant: {
        primary: "bg-gold text-navy hover:bg-gold/90",
        secondary:
          "border border-navy text-navy bg-transparent hover:bg-navy hover:text-white",
        "secondary-light":
          "border border-white/80 text-white bg-transparent hover:bg-white hover:text-navy",
        ghost: "text-navy hover:bg-ivory",
        link: "text-navy underline-offset-4 hover:underline px-0 py-0 min-h-0",
      },
      size: {
        default: "min-h-[44px] px-6 py-3",
        sm: "min-h-[40px] px-4 py-2 text-xs",
        lg: "min-h-[48px] px-7 py-3.5 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/** Branded button component supporting primary gold and secondary outline variants. */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
