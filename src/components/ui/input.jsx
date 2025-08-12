import React from "react"

// Simple utility function to combine class names
const cn = (...classes) => {
  return classes.filter(Boolean).join(" ")
}

const Input = React.forwardRef(
  ({ className = "", type = "text", variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "flex rounded-2xl border-2 bg-white/90 backdrop-blur-sm text-purple-900 placeholder:text-purple-400 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 shadow-sm file:border-0 file:bg-transparent file:font-medium file:text-purple-900"

    const variants = {
      default:
        "border-gray-300 hover:border-purple-400 focus-visible:border-purple-500 focus-visible:ring-purple-500/30 focus-visible:bg-white focus-visible:shadow-lg",

      luxury:
        "border-yellow-400/40 bg-gradient-to-r from-white/95 to-yellow-50/20 hover:border-yellow-500 focus-visible:border-yellow-500 focus-visible:ring-yellow-500/30 focus-visible:shadow-yellow-200/50 focus-visible:shadow-lg",

      elegant:
        "border-purple-300/50 bg-purple-50/30 hover:bg-white/90 hover:border-purple-400 focus-visible:border-purple-500 focus-visible:bg-white focus-visible:ring-purple-500/30 focus-visible:shadow-purple-200/50 focus-visible:shadow-lg",

      minimal:
        "border-gray-200 bg-white/70 hover:bg-white/90 hover:border-gray-300 focus-visible:border-purple-400 focus-visible:ring-purple-400/30",
    }

    const sizes = {
      default: "h-12 px-6 py-3 text-base",
      sm: "h-10 px-4 py-2 text-sm rounded-xl",
      lg: "h-14 px-8 py-4 text-lg",
      xl: "h-16 px-10 py-5 text-xl rounded-3xl",
    }

    const variantStyles = variants[variant] || variants.default
    const sizeStyles = sizes[size] || sizes.default

    return (
      <div className="relative group">
        <input type={type} className={cn(baseStyles, variantStyles, sizeStyles, className)} ref={ref} {...props} />

        {/* Elegant focus ring effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-yellow-400/10 opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none -z-10 blur-sm"></div>

        {/* Luxury shimmer effect on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -translate-x-full group-hover:translate-x-full transform transition-transform duration-1000"></div>
      </div>
    )
  },
)

Input.displayName = "Input"

export { Input }
