import { useState, useMemo } from 'react';
import { useExpenseState } from '../../context/ExpenseContext';
import { TrendChart } from './components/TrendChart';
import { CategoryBreakdown } from './components/CategoryBreakdown';
import { InsightsTable } from './components/InsightsTable';
import { Calendar } from 'lucide-react';

type TimeRange = '3M' | '6M' | '1Y';

export const InsightsPage = () => {
    const { state } = useExpenseState();
    const [range, setRange] = useState<TimeRange>('6M');

    // Helper to get formatted data
    const { trendData, categoryData } = useMemo(() => {
        // 1. Sort months chronologically
        const sortedMonths = [...state.months].sort((a, b) => a.month.localeCompare(b.month));

        // 2. Filter based on range
        const now = new Date();

        let monthsToInclude = 6;
        if (range === '3M') monthsToInclude = 3;
        if (range === '1Y') monthsToInclude = 12;

        // Simple filtering logic: take the last N items (assuming contiguous or sparse is fine)
        // ideally we filter by date comparison, but taking last N from sorted is a good MVP proxy if data is somewhat dense,
        // or effectively "Last N active months". 
        // Better: Filter strictly by date.

        const cutoffDate = new Date(now.getFullYear(), now.getMonth() - monthsToInclude + 1, 1);
        const cutoffStr = cutoffDate.toISOString().substring(0, 7);

        const filteredMonths = sortedMonths.filter(m => m.month >= cutoffStr);

        // 3. Prepare Trend Data
        const trendData = filteredMonths.map(m => ({
            month: m.month,
            amount: m.expenses.reduce((sum, e) => sum + e.amount, 0)
        }));

        // 4. Prepare Category Data
        const categoryMap = new Map<string, { amount: number; count: number }>();
        let totalAmount = 0;

        filteredMonths.forEach(m => {
            m.expenses.forEach(e => {
                const current = categoryMap.get(e.category) || { amount: 0, count: 0 };
                categoryMap.set(e.category, {
                    amount: current.amount + e.amount,
                    count: current.count + 1
                });
                totalAmount += e.amount;
            });
        });

        const categoryData = Array.from(categoryMap.entries()).map(([category, { amount, count }]) => ({
            category,
            amount,
            count,
            percentage: totalAmount > 0 ? (amount / totalAmount) * 100 : 0
        }));

        return { trendData, categoryData };
    }, [state.months, range]);

    return (
        <div className="space-y-8">
            {/* Header & Filter */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors">Insights</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">Analyze your spending habits over time.</p>
                </div>

                <div className="flex bg-white dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm self-start transition-colors">
                    {(['3M', '6M', '1Y'] as TimeRange[]).map((r) => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${range === r
                                ? 'bg-primary text-white shadow-sm'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                }`}
                        >
                            {r === '1Y' ? '1 Year' : r === '3M' ? '3 Months' : '6 Months'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Trends Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
                <div className="flex items-center gap-2 mb-6">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                        <Calendar className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Spending Trends</h2>
                </div>
                <TrendChart data={trendData} />
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Visual Category Breakdown */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Category Breakdown</h2>
                    <CategoryBreakdown data={categoryData} />
                </div>

                {/* Detailed Table */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Detailed Summary</h2>
                    <InsightsTable data={categoryData} />
                </div>
            </div>
        </div>
    );
};
