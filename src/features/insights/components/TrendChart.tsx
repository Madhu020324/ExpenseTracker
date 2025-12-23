import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useExpenseState } from '../../../context/ExpenseContext';

interface TrendData {
    month: string;
    amount: number;
}

interface TrendChartProps {
    data: TrendData[];
}

export const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
    const { state } = useExpenseState();
    const isDark = state.settings.theme === 'dark';

    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
                No data available for this range
            </div>
        );
    }

    return (
        <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#374151' : '#f3f4f6'} />
                    <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tickMargin={10}
                        tick={{ fill: isDark ? '#9ca3af' : '#6b7280' }}
                        tickFormatter={(value) => {
                            // value is 'YYYY-MM', format to 'Mon YY'
                            const [year, month] = value.split('-');
                            const date = new Date(Number(year), Number(month) - 1);
                            return date.toLocaleDateString('default', { month: 'short', year: '2-digit' });
                        }}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: isDark ? '#9ca3af' : '#6b7280' }}
                        tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                        cursor={{ stroke: isDark ? '#4b5563' : '#e5e7eb' }}
                        formatter={(value: any) => [`$${Number(value).toFixed(2)}`, 'Expenses']}
                        contentStyle={{
                            borderRadius: '8px',
                            border: 'none',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            backgroundColor: isDark ? '#1f2937' : '#fff',
                            color: isDark ? '#f3f4f6' : '#1f2937'
                        }}
                    />
                    <Line
                        type="monotone"
                        dataKey="amount"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: isDark ? '#1f2937' : '#fff' }}
                        activeDot={{ r: 6, strokeWidth: 2, stroke: isDark ? '#1f2937' : '#fff' }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
