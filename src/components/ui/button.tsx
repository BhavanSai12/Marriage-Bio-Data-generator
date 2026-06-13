import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1D1D] disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#8B1D1D] text-white hover:bg-[#721818] shadow-lg shadow-[#8B1D1D]/20": variant === "default",
            "border border-[#E5E2D9] bg-white hover:bg-[#F9F8F6] text-[#7A7568]": variant === "outline",
            "hover:bg-[#F3F1ED] text-[#7A7568]": variant === "ghost",
            "text-[#8B1D1D] underline-offset-4 hover:underline": variant === "link",
            "h-12 px-6 py-3 text-sm rounded-xl": size === "default",
            "h-9 rounded-lg px-3 text-xs": size === "sm",
            "h-14 rounded-xl px-10 text-base font-bold": size === "lg",
            "h-12 w-12 rounded-xl": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
