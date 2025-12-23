import { useExpenseDispatch, useExpenseState } from '../../../context/ExpenseContext';

export const PreferencesSection = () => {
    const { state } = useExpenseState();
    const dispatch = useExpenseDispatch();

    const currencies = [
        { code: 'USD', symbol: '$', name: 'US Dollar' },
        { code: 'EUR', symbol: '€', name: 'Euro' },
        { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
        { code: 'GBP', symbol: '£', name: 'British Pound' },
        { code: 'JPY', symbol: '¥', name: 'Japanese Yen' }
    ];

    const dateFormats = [
        'MM/DD/YYYY',
        'DD/MM/YYYY',
        'YYYY-MM-DD'
    ];

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">App Preferences</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
                    <select
                        value={state.settings.currency}
                        onChange={(e) => dispatch({ type: 'UPDATE_SETTINGS', payload: { currency: e.target.value } })}
                        className="w-full border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-white"
                    >
                        {currencies.map(c => (
                            <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Theme</label>
                    <select
                        value={state.settings.theme}
                        onChange={(e) => dispatch({ type: 'UPDATE_SETTINGS', payload: { theme: e.target.value as 'light' | 'dark' } })}
                        className="w-full border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-white"
                    >
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Format</label>
                    <select
                        value={state.settings.dateFormat}
                        onChange={(e) => dispatch({ type: 'UPDATE_SETTINGS', payload: { dateFormat: e.target.value } })}
                        className="w-full border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-white"
                    >
                        {dateFormats.map(fmt => (
                            <option key={fmt} value={fmt}>{fmt}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};
