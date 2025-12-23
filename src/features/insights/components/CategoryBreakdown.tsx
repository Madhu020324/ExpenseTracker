import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { useExpenseState } from '../../../context/ExpenseContext';

interface CategoryData {
    category: string;
    amount: number;
    percentage: number;
}

interface CategoryBreakdownProps {
    data: CategoryData[];
}

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1', '#64748b'];

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({ data }) => {
    const { state } = useExpenseState();
    const isDark = state.settings.theme === 'dark';

    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
                No category data
            </div>
        );
    }

    // Sort by amount desc
    const sortedData = [...data].sort((a, b) => b.amount - a.amount);

    return (
        <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={sortedData}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={isDark ? '#374151' : '#f3f4f6'} />
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="category"
                        type="category"
                        width={100}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: isDark ? '#9ca3af' : '#6b7280' }}
                    />
                    <Tooltip
                        cursor={{ fill: isDark ? '#374151' : '#f9fafb' }}
                        formatter={(value: any) => [`$${Number(value).toFixed(2)}`, 'Spent']}
                        contentStyle={{
                            borderRadius: '8px',
                            border: 'none',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            backgroundColor: isDark ? '#1f2937' : '#fff',
                            color: isDark ? '#f3f4f6' : '#1f2937'
                        }}
                    />
                    <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={20}>
                        {sortedData.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
