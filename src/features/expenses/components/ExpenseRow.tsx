import { useState, useEffect } from 'react';
import type { Expense } from '../../../types/expense';
import { Trash2 } from 'lucide-react';
import { useExpenseDispatch, useExpenseState } from '../../../context/ExpenseContext';

interface ExpenseRowProps {
    expense: Expense;
    onKeyDown: (e: React.KeyboardEvent, field: keyof Expense) => void;
    isFocused?: boolean; // Prop to potentially focus specific cells if we wanted fine-grained control
}

// Categories for dropdown (can be expanded)
export const ExpenseRow: React.FC<ExpenseRowProps> = ({ expense, onKeyDown }) => {
    const dispatch = useExpenseDispatch();
    const { state } = useExpenseState();
    const categories = state.categories;

    const [localExpense, setLocalExpense] = useState(expense);
    const [errors, setErrors] = useState<Partial<Record<keyof Expense, boolean>>>({});

    // Sync local state if parent updates (important for resets)
    useEffect(() => {
        setLocalExpense(expense);
    }, [expense]);

    const validate = (field: keyof Expense, value: any) => {
        let isValid = true;
        if (field === 'amount') isValid = Number(value) > 0;
        if (field === 'description') isValid = String(value).trim().length > 0;
        if (field === 'category') isValid = String(value).trim().length > 0;

        setErrors((prev) => ({ ...prev, [field]: !isValid }));
        return isValid;
    };

    const handleChange = (field: keyof Expense, value: any) => {
        const updated = { ...localExpense, [field]: value };
        setLocalExpense(updated);
        validate(field, value);

        // Debounce or immediate update? Requirement says "immediately update".
        // For smoother typing, we might want to debounce, but let's try direct dispatch first.
        // If it lags, we move to onBlur.
        if (field === 'amount') {
            updated.amount = Number(value);
        }

        const month = updated.date.substring(0, 7);
        dispatch({ type: 'EDIT_EXPENSE', payload: { month, expense: updated } });
    };

    const handleDelete = () => {
        const month = expense.date.substring(0, 7);
        dispatch({ type: 'DELETE_EXPENSE', payload: { expenseId: expense.id, month } });
    };

    // Helper to creating standardized cell classes
    const getCellClass = (field: keyof Expense) => {
        const base = "w-full bg-transparent border-none focus:ring-2 focus:ring-primary/50 text-sm py-2 px-3 focus:outline-none dark:text-gray-200 dark:placeholder-gray-600";
        return errors[field] ? `${base} bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400` : `${base} text-gray-700`;
    };

    return (
        <tr className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
            <td className="p-1">
                <input
                    type="date"
                    className={getCellClass('date')}
                    value={localExpense.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    onKeyDown={(e) => onKeyDown(e, 'date')}
                    data-id={expense.id}
                    data-field="date"
                />
            </td>
            <td className="p-1">
                <input
                    type="text"
                    className={getCellClass('description')}
                    value={localExpense.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    onKeyDown={(e) => onKeyDown(e, 'description')}
                    placeholder="Description"
                    data-id={expense.id}
                    data-field="description"
                />
            </td>
            <td className="p-1">
                <select
                    className={getCellClass('category')}
                    value={localExpense.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    onKeyDown={(e) => onKeyDown(e, 'category')}
                    data-id={expense.id}
                    data-field="category"
                >
                    <option value="" disabled className="dark:bg-gray-800">Select Category</option>
                    {categories.map(c => <option key={c} value={c} className="dark:bg-gray-800">{c}</option>)}
                </select>
            </td>
            <td className="p-1">
                <input
                    type="number"
                    className={getCellClass('amount')}
                    value={localExpense.amount || ''}
                    onChange={(e) => handleChange('amount', e.target.value)}
                    onKeyDown={(e) => onKeyDown(e, 'amount')}
                    placeholder="0.00"
                    step="0.01"
                    data-id={expense.id}
                    data-field="amount"
                />
            </td>
            <td className="p-1 w-12 text-center">
                <button
                    onClick={handleDelete}
                    className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:opacity-100 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    aria-label="Delete expense"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </td>
        </tr>
    );
};
