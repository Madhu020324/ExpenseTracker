import { useState } from 'react';
import { useExpenseState } from '../../context/ExpenseContext';
import { ExpenseTable } from './components/ExpenseTable';
import { getCurrentMonth } from '../../utils/dateUtils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DataControls } from '../data-management/DataControls';

export const ExpensesPage = () => {
    const { getExpensesByMonth } = useExpenseState();

    // Default to current month, but allow user to switch (basic impl)
    const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

    const expenses = getExpensesByMonth(selectedMonth);

    const handleMonthChange = (direction: 'prev' | 'next') => {
        const [year, month] = selectedMonth.split('-').map(Number);
        const date = new Date(year, month - 1); // JS Date zero indexed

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

    // Calculate totals locally for display
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors">Expenses</h1>
                    <div className="flex items-center gap-4 mt-1">
                        <p className="text-gray-500 dark:text-gray-400 transition-colors">Manage and track your daily spending.</p>
                        <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 hidden md:block"></div>
                        <DataControls currentMonth={selectedMonth} />
                    </div>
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

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Expenses</h3>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">${totalExpenses.toFixed(2)}</p>
                </div>
            </div>

            <ExpenseTable
                expenses={expenses}
                month={selectedMonth}
                onSwitchMonth={setSelectedMonth}
            />
        </div>
    );
};
