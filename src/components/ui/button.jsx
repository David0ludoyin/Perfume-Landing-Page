import React from "react"

// Simple utility function to combine class names
const cn = (...classes) => {
  return classes.filter(Boolean).join(" ")
}

const Button = React.forwardRef(
  ({ className = "", variant = "default", size = "default", children, disabled = false, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group cursor-pointer"

    const variants = {
      default:
        "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 hover:-translate-y-0.5 focus-visible:ring-purple-500/50",

      luxury:
        "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl hover:shadow-purple-500/25 hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 hover:-translate-y-0.5 focus-visible:ring-purple-500/50 before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",

      premium:
        "bg-gradient-to-r from-indigo-900 via-purple-600 to-purple-500 text-white shadow-2xl hover:shadow-purple-500/30 border border-yellow-400/20 hover:border-yellow-400/40 transform hover:scale-110 hover:-translate-y-1 focus-visible:ring-purple-500/50 before:absolute before:inset-0 before:bg-gradient-to-45deg before:from-transparent before:via-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 font-bold tracking-wide",

      outline:
        "border-2 border-purple-300/50 bg-white/90 backdrop-blur-sm text-purple-700 hover:bg-purple-50 hover:border-purple-400 hover:text-purple-800 focus-visible:ring-purple-500/50 shadow-sm hover:shadow-lg transition-all duration-300",

      secondary:
        "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300 hover:text-gray-800 shadow-sm hover:shadow-md transform hover:scale-105 focus-visible:ring-gray-500/50",

      ghost:
        "text-purple-700 hover:bg-purple-100 hover:text-purple-800 focus-visible:ring-purple-500/50 transition-all duration-300",

      destructive:
        "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg hover:shadow-xl transform hover:scale-105 focus-visible:ring-red-500/50",
    }

    const sizes = {
      default: "h-10 px-4 py-2 text-sm rounded-lg",
      sm: "h-8 px-3 py-1 text-xs rounded-md",
      lg: "h-12 px-6 py-3 text-base rounded-xl",
      xl: "h-14 px-8 py-4 text-lg rounded-2xl",
      icon: "h-10 w-10 rounded-lg",
      "icon-sm": "h-8 w-8 rounded-md",
      "icon-lg": "h-12 w-12 rounded-xl",
    }

    const variantStyles = variants[variant] || variants.default
    const sizeStyles = sizes[size] || sizes.default

    return (
      <button className={cn(baseStyles, variantStyles, sizeStyles, className)} ref={ref} disabled={disabled} {...props}>
        <span className="relative z-10 flex items-center justify-center whitespace-nowrap">{children}</span>
      </button>
    )
  },
)

Button.displayName = "Button"

export { Button }