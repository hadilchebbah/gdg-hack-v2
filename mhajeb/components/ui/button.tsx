import * as React from "react"

import { cn } from "@/lib/utils"

interface ButtonVariantsProps {
  variant?: string
  size?: string
}

const buttonVariants = (props?: ButtonVariantsProps) => {
  const { variant = "default", size = "default" } = props || {}
  
  const variants: Record<string, string> = {
    default: "bg-purple-600 hover:bg-purple-700 text-white",
    outline: "border border-gray-300 hover:bg-gray-50",
    ghost: "hover:bg-gray-100",
  }

  const sizes: Record<string, string> = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  }

  return `${variants[variant] || variants.default} ${sizes[size] || sizes.default} inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed`
}

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string; size?: string }
>(({ className, variant, size, ...props }, ref) => (
  <button
    className={cn(buttonVariants({ variant, size }), className)}
    ref={ref}
    {...props}
  />
))
Button.displayName = "Button"

export { Button, buttonVariants }
