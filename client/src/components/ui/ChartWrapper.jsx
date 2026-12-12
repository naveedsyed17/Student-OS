import React from 'react';
import Card from './Card';

const ChartWrapper = ({ title, children, className = '' }) => {
    return (
        <Card className={`flex flex-col border border-gray-100 bg-white shadow-sm ${className}`}>
            {title && (
                <div className="mb-6 flex justify-between items-center">
                    <h3 className="text-gray-900 font-bold font-display text-lg">{title}</h3>
                </div>
            )}
            <div className="flex-1 w-full min-h-[300px]">
                {children}
            </div>
        </Card>
    );
};

export default ChartWrapper;
