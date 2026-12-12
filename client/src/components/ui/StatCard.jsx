import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

const StatCard = ({ title, value, subtitle, icon: Icon, trend }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        >
            <Card className="flex flex-col h-full group">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary/20 transition-colors">
                        {Icon && <Icon size={24} />}
                    </div>
                    {trend !== undefined && (
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                            {trend >= 0 ? '+' : ''}{trend}%
                        </span>
                    )}
                </div>

                <h3 className="text-gray-500 font-medium text-sm mb-1">{title}</h3>
                <div className="text-3xl font-extrabold text-gray-900 mb-1 tracking-tight font-display">{value}</div>
                {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
            </Card>
        </motion.div>
    );
};

export default StatCard;
