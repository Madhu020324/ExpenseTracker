import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { Expense } from '../../../types/expense';
import { useExpenseState } from '../../../context/ExpenseContext';

interface ExpensePieChartProps {
    expenses: Expense[];
}

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1', '#64748b'];

export const ExpensePieChart: React.FC<ExpensePieChartProps> = ({ expenses }) => {
    const { state } = useExpenseState();
    const isDark = state.settings.theme === 'dark';

    const data = expenses.reduce((acc, curr) => {
        const existing = acc.find(item => item.name === curr.category);
        if (existing) {
            existing.value += curr.amount;
        } else if (curr.category) {
            acc.push({ name: curr.category, value: curr.amount });
        }
        return acc;
    }, [] as { name: string; value: number }[]);

    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
                No expense data
            </div>
        );
    }

    return (
        <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke={isDark ? '#1f2937' : '#fff'}
                        strokeWidth={2}
                    >
                        {data.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: any) => `$${Number(value).toFixed(2)}`}
                        contentStyle={{
                            borderRadius: '8px',
                            border: 'none',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            backgroundColor: isDark ? '#1f2937' : '#fff',
                            color: isDark ? '#f3f4f6' : '#1f2937'
                        }}
                    />
                    <Legend formatter={(value) => <span style={{ color: isDark ? '#d1d5db' : '#374151' }}>{value}</span>} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};
