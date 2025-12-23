import { ArrowDownCircle } from 'lucide-react';

interface SummaryCardsProps {
    expenses: number;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ expenses }) => {
    return (
        <div className="grid grid-cols-1 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center gap-4 transition-colors">
                <div className="p-3 bg-red-50 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400">
                    <ArrowDownCircle className="h-6 w-6" />
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Expenses</p>
                    <p className="text-2xl font-bold text-gray-800 dark:text-white">${expenses.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
};
