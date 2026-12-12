import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            transition={{
                repeat: Infinity,
                repeatType: 'reverse',
                duration: 1,
                ease: 'easeInOut'
            }}
            className={`bg-white/5 border border-white/5 rounded-xl ${className}`}
            {...props}
        />
    );
};

export const DashboardSkeleton = () => (
    <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} className="h-32" />
            ))}
        </div>
        <Skeleton className="h-[400px]" />
    </div>
);

export const ModuleSkeleton = () => (
    <div className="space-y-8 mt-4">
        <div className="flex justify-between items-center mb-8">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-12 w-32" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
        </div>
        <Skeleton className="h-96" />
    </div>
);

export default Skeleton;
