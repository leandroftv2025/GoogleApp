
import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    change: string;
    changeType: 'increase' | 'decrease' | 'neutral';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, changeType }) => {
    const changeColor = {
        increase: 'text-green-400',
        decrease: 'text-red-400',
        neutral: 'text-gray-400',
    }[changeType];

    return (
        <div className="bg-brand-secondary/50 border border-white/10 rounded-xl p-6 shadow-glass backdrop-blur-lg transition-all duration-300 hover:border-brand-accent/50 hover:shadow-glow">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-brand-text-secondary">{title}</p>
                <div className="text-brand-accent">
                    {icon}
                </div>
            </div>
            <div className="mt-2">
                <h3 className="text-3xl font-bold text-white">{value}</h3>
                <p className={`mt-1 text-sm ${changeColor}`}>
                    {change}
                </p>
            </div>
        </div>
    );
};

export default StatCard;
