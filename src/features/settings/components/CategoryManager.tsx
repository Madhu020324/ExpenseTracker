import { useState } from 'react';
import { useExpenseDispatch, useExpenseState } from '../../../context/ExpenseContext';
import { Plus, X } from 'lucide-react';

export const CategoryManager = () => {
    const { state } = useExpenseState();
    const dispatch = useExpenseDispatch();
    const [newCategory, setNewCategory] = useState('');

    const handleAdd = () => {
        if (newCategory.trim()) {
            dispatch({ type: 'ADD_CATEGORY', payload: newCategory.trim() });
            setNewCategory('');
        }
    };

    const handleDelete = (category: string) => {
        if (window.confirm(`Are you sure you want to delete "${category}"?`)) {
            dispatch({ type: 'DELETE_CATEGORY', payload: category });
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Expense Categories</h2>

            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Add new category..."
                    className="flex-1 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-white"
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                />
                <button
                    onClick={handleAdd}
                    disabled={!newCategory.trim()}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                >
                    <Plus className="h-4 w-4" />
                    Add
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                {state.categories.map((category) => (
                    <div key={category} className="group flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-white dark:hover:bg-gray-600 hover:shadow-sm transition-all">
                        <span>{category}</span>
                        <button
                            onClick={() => handleDelete(category)}
                            className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-full p-0.5"
                            aria-label={`Delete category ${category}`}
                        >
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
