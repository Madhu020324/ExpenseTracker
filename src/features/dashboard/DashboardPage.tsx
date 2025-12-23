import { useState } from 'react';
import { useExpenseState } from '../../context/ExpenseContext';
import { getCurrentMonth } from '../../utils/dateUtils';
import {
    ChevronLeft,
    ChevronRight,
    FileSpreadsheet,
    PlusCircle
} from 'lucide-react';
import { SummaryCards } from './components/SummaryCards';
import { ExpensePieChart } from './components/ExpensePieChart';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
    const { getExpensesByMonth } = useExpenseState();
    const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

    const expenses = getExpensesByMonth(selectedMonth);
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    const handleMonthChange = (direction: 'prev' | 'next') => {
        const [year, month] = selectedMonth.split('-').map(Number);
        const date = new Date(year, month - 1);

        if (direction === 'prev') date.setMonth(date.getMonth() - 1);
        else date.setMonth(date.getMonth() + 1);

        const newYear = date.getFullYear();
        const newMonth = String(date.getMonth() + 1).padStart(2, '0');
        setSelectedMonth(`${newYear}-${newMonth}`);
    };

    const formatMonthDisplay = (yyyyMM: string) => {
        const [year, month] = yyyyMM.split('-');
        const date = new Date(Number(year), Number(month) - 1);
        return date.toLocaleDateString('default', { month: 'long', year: 'numeric' });
    };

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-900 rounded-2xl p-8 text-white shadow-xl">
                <h1 className="text-3xl font-bold mb-4">Welcome to Expense Tracker</h1>
                <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
                    Your data is never stored on any server. You can download your expenses as an Excel file at any time after entering them.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                            <PlusCircle className="h-6 w-6" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">New User</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Start Fresh</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        New here? Go to the Expenses tab and start adding your expenses for the current month.
                    </p>
                    <Link
                        to="/expenses"
                        className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                        Go to Expenses
                    </Link>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                            <FileSpreadsheet className="h-6 w-6" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Returning User</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Continue Tracking</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        Welcome back! Upload the Excel file you previously downloaded, then continue adding expenses.
                    </p>
                    <Link
                        to="/expenses"
                        className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                    >
                        Upload Excel & Continue
                    </Link>
                </div>
            </div>

            <div className="h-px bg-gray-200 dark:bg-gray-700" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors">Financial Overview</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">Track your spending habits.</p>
                </div>

                <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 self-start md:self-auto transition-colors">
                    <button onClick={() => handleMonthChange('prev')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400 transition-colors">
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="font-semibold text-gray-700 dark:text-gray-200 min-w-[140px] text-center">
                        {formatMonthDisplay(selectedMonth)}
                    </span>
                    <button onClick={() => handleMonthChange('next')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400 transition-colors">
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <SummaryCards expenses={totalExpenses} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Expense Distribution</h3>
                    <ExpensePieChart expenses={expenses} />
                </div>
            </div>
        </div>
    );
};
