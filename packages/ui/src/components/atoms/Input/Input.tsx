"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";

const inputVariants = cva(
  "flex h-10 w-full rounded-3 border bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
  {
    variants: {
      error: {
        false: [
          "border-input",
          "hover:border-border-strong",
          "focus-visible:border-border-strong",
        ],
        true: [
          "border-red-300 dark:border-red-700",
          "hover:border-destructive dark:hover:border-red-400",
          "focus-visible:border-destructive dark:focus-visible:border-red-400",
        ],
      },
      disabled: {
        false: "",
        true: [
          "cursor-not-allowed opacity-50",
          "bg-muted",
          "border-input",
          "hover:border-input",
          "focus:outline-none focus:ring-0 focus:ring-offset-0",
          "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
          "focus-within:outline-none focus-within:ring-0 focus-within:ring-offset-0",
        ],
      },
    },
    compoundVariants: [
      {
        error: true,
        disabled: true,
        class: [
          "border-red-300 dark:border-red-700",
          "hover:border-red-300 dark:hover:border-red-700",
          "focus:outline-none focus:ring-0 focus:ring-offset-0",
          "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
          "focus-within:outline-none focus-within:ring-0 focus-within:ring-offset-0",
        ],
      },
    ],
    defaultVariants: {
      error: false,
      disabled: false,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "disabled">,
    VariantProps<typeof inputVariants> {
  disabled?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, disabled, tabIndex, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ error, disabled: !!disabled, className }))}
        ref={ref}
        disabled={disabled}
        tabIndex={disabled ? -1 : tabIndex}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input, inputVariants };
