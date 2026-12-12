import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'solid',
    className = '',
    disabled = false,
    isLoading = false,
    ...props
}) => {
    const baseStyle = "relative inline-flex items-center justify-center font-semibold rounded-xl text-sm transition-all duration-300 overflow-hidden";
    const disabledStyle = disabled || isLoading ? "opacity-50 cursor-not-allowed" : "hover:-translate-y-0.5";

    // Padding logic
    const padding = "px-6 py-3";

    // Variants
    const variants = {
        solid: "bg-primary text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:bg-orange-600",
        outline: "border-2 border-primary text-primary hover:bg-orange-50",
        ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100",
        danger: "bg-red-50 text-red-600 hover:bg-red-100"
    };

    return (
        <motion.button
            whileTap={{ scale: disabled || isLoading ? 1 : 0.97 }}
            className={`${baseStyle} ${padding} ${variants[variant]} ${disabledStyle} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-inherit">
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                </div>
            )}
            <span className={isLoading ? 'opacity-0' : 'opacity-100 flex items-center gap-2'}>
                {children}
            </span>
        </motion.button>
    );
};

export default Button;
