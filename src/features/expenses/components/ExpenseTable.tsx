import { useRef, useState } from 'react';
import type { Expense } from '../../../types/expense';
import { ExpenseRow } from './ExpenseRow';
import { useExpenseDispatch } from '../../../context/ExpenseContext';
import { Plus } from 'lucide-react';
import { getTodayDateString } from '../../../utils/dateUtils';
import { MonthConfirmationModal } from './MonthConfirmationModal';

interface ExpenseTableProps {
    expenses: Expense[];
    month: string;
    onSwitchMonth: (month: string) => void;
}

export const ExpenseTable: React.FC<ExpenseTableProps> = ({ expenses, month, onSwitchMonth }) => {
    const dispatch = useExpenseDispatch();
    const tableRef = useRef<HTMLTableSectionElement>(null);
    const [showModal, setShowModal] = useState(false);
    const [pendingDate, setPendingDate] = useState<string>('');

    const focusNewRow = () => {
        setTimeout(() => {
            const rows = tableRef.current?.querySelectorAll('tr');
            if (rows && rows.length > 0) {
                const lastRow = rows[rows.length - 1];
                const firstInput = lastRow.querySelector('input') as HTMLInputElement;
                firstInput?.focus();
            }
        }, 50);
    };

    const addExpense = (date: string, targetMonth: string) => {
        const newExpense: Expense = {
            id: crypto.randomUUID(),
            date: date,
            description: '',
            category: '',
            amount: 0,
        };
        dispatch({ type: 'ADD_EXPENSE', payload: { month: targetMonth, expense: newExpense } });
        focusNewRow();
    };

    const handleAddRow = () => {
        const today = getTodayDateString();
        const todayMonth = today.substring(0, 7);

        if (todayMonth === month) {
            // Happy path: Today is in current view
            addExpense(today, month);
        } else {
            // Mismatch: Today is NOT in current view
            setPendingDate(today);
            setShowModal(true);
        }
    };

    const handleConfirmSwitch = () => {
        const todayMonth = pendingDate.substring(0, 7);
        onSwitchMonth(todayMonth);
        addExpense(pendingDate, todayMonth);
        setShowModal(false);
    };

    const handleConfirmCurrent = () => {
        // Use the selected month's first day or today's day clamped? 
        // Let's use today's day number but in the selected month.
        // e.g. Feb 30 -> Feb 28. 
        // Simple approach: Use 1st of month to be safe, or try to keep day.
        // Let's keep day, handling overflow.
        const [year, m] = month.split('-').map(Number);
        const [_, __, day] = pendingDate.split('-').map(Number);

        // Construct date in selected month
        const date = new Date(year, m - 1, day);
        // If month rolled over (e.g. Feb 30 -> Mar 2), reset to last day of month
        if (date.getMonth() !== m - 1) {
            date.setMonth(m - 1);
            date.setDate(0); // Last day of previous (which is our target m-1 actually... wait. setDate(0) sets to last day of PREV month. 
            // We want last day of THIS month.
            // new Date(year, m, 0) gives last day of month m-1 (0-indexed).
            // Correct logic:
            const lastDay = new Date(year, m, 0).getDate();
            const safeDay = Math.min(day, lastDay);
            // const safeDate = new Date(year, m - 1, safeDay); // Unused
            const safeDateStr = `${year}-${String(m).padStart(2, '0')}-${String(safeDay).padStart(2, '0')}`;
            addExpense(safeDateStr, month);
        } else {
            // Safe date
            const safeDateStr = `${year}-${String(m).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            addExpense(safeDateStr, month);
        }
        setShowModal(false);
    };

    // Keyboard Navigation Logic
    const handleKeyDown = (e: React.KeyboardEvent, field: keyof Expense) => {
        const target = e.target as HTMLElement;
        const currentRow = target.closest('tr');
        if (!currentRow || !tableRef.current) return;

        const rows = Array.from(tableRef.current.children) as HTMLTableRowElement[];
        const rowIndex = rows.indexOf(currentRow);
        const cells = ['date', 'description', 'category', 'amount'];
        const cellIndex = cells.indexOf(field as string);

        if (e.key === 'Enter') {
            e.preventDefault();
            // Move to next cell or next row
            if (cellIndex < cells.length - 1) {
                // Next cell same row
                const nextInput = currentRow.querySelector(`[data-field="${cells[cellIndex + 1]}"]`) as HTMLElement;
                nextInput?.focus();
            } else {
                // Next row first cell
                if (rowIndex < rows.length - 1) {
                    const nextRow = rows[rowIndex + 1];
                    const firstInput = nextRow.querySelector(`[data-field="date"]`) as HTMLElement;
                    firstInput?.focus();
                } else {
                    // If last row, add new row
                    handleAddRow();
                }
            }
        } else if (e.key === 'ArrowUp') {
            if (rowIndex > 0) {
                const prevRow = rows[rowIndex - 1];
                const targetInput = prevRow.querySelector(`[data-field="${field}"]`) as HTMLElement;
                targetInput?.focus();
            }
        } else if (e.key === 'ArrowDown') {
            if (rowIndex < rows.length - 1) {
                const nextRow = rows[rowIndex + 1];
                const targetInput = nextRow.querySelector(`[data-field="${field}"]`) as HTMLElement;
                targetInput?.focus();
            }
        }
    };

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                <th className="px-4 py-3 w-40">Date</th>
                                <th className="px-4 py-3">Description</th>
                                <th className="px-4 py-3 w-48">Category</th>
                                <th className="px-4 py-3 w-32">Amount</th>
                                <th className="px-4 py-3 w-12"></th>
                            </tr>
                        </thead>
                        <tbody ref={tableRef} className="bg-white dark:bg-gray-800">
                            {expenses.map((expense) => (
                                <ExpenseRow
                                    key={expense.id}
                                    expense={expense}
                                    onKeyDown={handleKeyDown}
                                />
                            ))}
                            {expenses.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-400 dark:text-gray-500">
                                        No expenses for this month. Click below to add one.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 transition-colors">
                    <button
                        onClick={handleAddRow}
                        className="flex items-center gap-2 text-primary font-medium hover:bg-white dark:hover:bg-gray-700 hover:shadow-sm px-4 py-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <Plus className="h-4 w-4" />
                        Add Expense
                    </button>
                </div>
            </div>

            <MonthConfirmationModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onConfirmSwitch={handleConfirmSwitch}
                onConfirmCurrent={handleConfirmCurrent}
                currentMonth={month}
                targetMonth={pendingDate.substring(0, 7)}
                targetDate={pendingDate}
            />
        </>
    );
};
