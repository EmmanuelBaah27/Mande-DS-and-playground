"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleNotchIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center rounded-full text-base-medium transition-colors",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none cursor-pointer ring-offset-background",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-primary text-primary-foreground",
          "hover:bg-primary/90 focus-visible:bg-primary/90",
          "disabled:bg-neutral-200 dark:disabled:bg-neutral-700 disabled:text-neutral-400 dark:disabled:text-neutral-500",
        ],
        secondary: [
          "bg-background text-foreground border border-border",
          "hover:bg-accent hover:border-border focus-visible:bg-accent focus-visible:ring-ring",
          "disabled:bg-background disabled:border-border-subtle disabled:text-neutral-400 dark:disabled:text-neutral-500",
        ],
        tertiary: [
          "bg-transparent text-foreground",
          "hover:bg-muted focus-visible:bg-muted",
          "disabled:text-neutral-400 dark:disabled:text-neutral-500",
        ],
        destructive: [
          "bg-destructive text-destructive-foreground",
          "hover:bg-destructive/90 focus-visible:bg-destructive/90 focus-visible:ring-ring",
          "disabled:bg-neutral-200 dark:disabled:bg-neutral-700 disabled:text-neutral-400 dark:disabled:text-neutral-500",
        ],
        "secondary-destructive": [
          "bg-background text-destructive dark:text-red-400 border border-red-300 dark:border-red-700",
          "hover:bg-destructive-subtle hover:text-destructive dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-700",
          "focus-visible:bg-destructive-subtle focus-visible:text-destructive dark:focus-visible:text-red-400 focus-visible:ring-ring",
          "disabled:bg-background disabled:border-border-subtle dark:disabled:border-border-subtle disabled:text-neutral-400 dark:disabled:text-neutral-500",
        ],
        "tertiary-destructive": [
          "bg-transparent text-destructive dark:text-red-400",
          "hover:bg-destructive-subtle hover:text-destructive dark:hover:text-red-400",
          "focus-visible:bg-transparent focus-visible:text-destructive dark:focus-visible:text-red-400 focus-visible:ring-ring",
          "disabled:text-neutral-400 dark:disabled:text-neutral-500",
        ],
      },
      size: {
        default: "h-[40px] py-[10px] px-5",
        sm: "h-[32px] py-1 px-3",
        icon: "h-8 w-8 p-2",
      },
      iconPosition: {
        none: "",
        left: "gap-2",
        right: "gap-2",
        only: "",
      },
    },
    compoundVariants: [
      { size: "default", iconPosition: "left",  className: "pl-3 pr-5 gap-2" },
      { size: "default", iconPosition: "right", className: "pl-5 pr-3 gap-2" },
      { size: "default", iconPosition: "only",  className: "h-[40px] w-[40px] p-[10px]" },
      { size: "sm",      iconPosition: "left",  className: "pl-2 pr-3 gap-1" },
      { size: "sm",      iconPosition: "right", className: "pl-3 pr-2 gap-1" },
      { size: "sm",      iconPosition: "only",  className: "h-[32px] w-[32px] p-2" },
      { size: "icon",    iconPosition: "only",  className: "h-8 w-8 p-2" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "default",
      iconPosition: "none",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: "left" | "right" | "only"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size = "default",
      iconPosition,
      icon,
      loading,
      disabled,
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"

    const resolvedIconPosition: "none" | "left" | "right" | "only" =
      size === "icon"
        ? "only"
        : loading
          ? "none"
          : icon
            ? (iconPosition ?? "left")
            : "none"

    const iconSize = size === "sm" || size === "icon" ? 16 : 20
    const loadingWidth = size === "sm" ? "min-w-[76px]" : "min-w-[92px]"
    const isIconOnly = resolvedIconPosition === "only"

    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, iconPosition: resolvedIconPosition, className }),
          loading && loadingWidth
        )}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-label={isIconOnly && typeof children === "string" ? children : undefined}
        {...props}
      >
        {loading ? (
          <CircleNotchIcon
            className="animate-spin shrink-0"
            size={iconSize}
            weight="bold"
            aria-hidden
          />
        ) : resolvedIconPosition === "left" && icon ? (
          <>
            <span className={cn("inline-flex items-center shrink-0 [&>svg]:shrink-0", size === "sm" ? "[&>svg]:size-4" : "[&>svg]:size-5")}>
              {icon}
            </span>
            {children}
          </>
        ) : resolvedIconPosition === "right" && icon ? (
          <>
            {children}
            <span className={cn("inline-flex items-center shrink-0 [&>svg]:shrink-0", size === "sm" ? "[&>svg]:size-4" : "[&>svg]:size-5")}>
              {icon}
            </span>
          </>
        ) : resolvedIconPosition === "only" && icon ? (
          <span className={cn("inline-flex items-center justify-center shrink-0 [&_svg]:shrink-0", size === "sm" || size === "icon" ? "[&_svg]:size-4" : "[&_svg]:size-5")}>
            {icon}
          </span>
        ) : (
          children
        )}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
