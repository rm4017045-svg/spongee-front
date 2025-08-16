import * as React from "react";

// Helper function to merge class names
const mergeClasses = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

// Function to generate button classes based on variant and size
const getButtonClasses = ({ variant, size }) => {
  // Base classes
  const baseClasses =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

  // Variant classes
  const variantClasses = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline:
      "border border-gray-300 bg-white hover:bg-gray-100 hover:text-gray-800",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    ghost: "hover:bg-gray-100 hover:text-gray-800",
    link: "text-blue-600 underline-offset-4 hover:underline",
  };

  // Size classes
  const sizeClasses = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  return mergeClasses(
    baseClasses,
    variantClasses[variant] || variantClasses.default,
    sizeClasses[size] || sizeClasses.default
  );
};

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", as, children, ...props }, ref) => {
    // Default to 'button' element if 'as' is not provided
    const Component = as || "button";

    return (
      <Component
        className={mergeClasses(getButtonClasses({ variant, size }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
Button.displayName = "Button";

export { Button };