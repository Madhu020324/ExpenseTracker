import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { ExpenseAction, ExpenseContextType, ExpenseState } from '../types/expense';

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

const STORAGE_KEY = 'expense-tracker-data';

const defaultCategories = [
    'Food', 'Housing', 'Utilities', 'Transportation', 'Entertainment', 'Healthcare', 'Personal Care', 'Education', 'Savings', 'Debt', 'Gifts', 'Groceries', 'Fuel', 'Other'
];

const initialState: ExpenseState = {
    months: [],
    settings: {
        currency: 'USD',
        dateFormat: 'MM/DD/YYYY',
        theme: 'light'
    },
    categories: defaultCategories
};

const expenseReducer = (state: ExpenseState, action: ExpenseAction): ExpenseState => {
    switch (action.type) {
        case 'ADD_EXPENSE': {
            const { month, expense } = action.payload;
            const existingMonthIndex = state.months.findIndex(m => m.month === month);
            let updatedMonths = [...state.months];

            if (existingMonthIndex >= 0) {
                updatedMonths[existingMonthIndex] = {
                    ...updatedMonths[existingMonthIndex],
                    expenses: [...updatedMonths[existingMonthIndex].expenses, expense]
                };
            } else {
                updatedMonths.push({
                    month,
                    income: 0,
                    expenses: [expense]
                });
            }
            return { ...state, months: updatedMonths };
        }
        case 'EDIT_EXPENSE': {
            const { month, expense } = action.payload;
            const updatedMonths = state.months.map(m => {
                if (m.month === month) {
                    return {
                        ...m,
                        expenses: m.expenses.map(e => e.id === expense.id ? expense : e)
                    };
                }
                return m;
            });
            return { ...state, months: updatedMonths };
        }
        case 'DELETE_EXPENSE': {
            const { month, expenseId } = action.payload;
            const updatedMonths = state.months.map(m => {
                if (m.month === month) {
                    return {
                        ...m,
                        expenses: m.expenses.filter(e => e.id !== expenseId)
                    };
                }
                return m;
            });
            return { ...state, months: updatedMonths };
        }


        case 'LOAD_DATA':
            return {
                ...initialState,
                ...action.payload,
                categories: action.payload.categories || initialState.categories,
                settings: action.payload.settings || initialState.settings
            };
        case 'BATCH_ADD_EXPENSES': {
            const expenses = action.payload;
            let updatedMonths = [...state.months];

            expenses.forEach((expense) => {
                const expenseMonth = expense.date.substring(0, 7);
                const existingMonthIndex = updatedMonths.findIndex(m => m.month === expenseMonth);

                if (existingMonthIndex >= 0) {
                    const currentMonthData = updatedMonths[existingMonthIndex];
                    const isDuplicate = currentMonthData.expenses.some(e =>
                        e.date === expense.date &&
                        e.amount === expense.amount &&
                        e.category === expense.category &&
                        e.description === expense.description
                    );

                    if (!isDuplicate) {
                        updatedMonths[existingMonthIndex] = {
                            ...currentMonthData,
                            expenses: [...currentMonthData.expenses, expense]
                        };
                    }
                } else {
                    updatedMonths.push({
                        month: expenseMonth,
                        income: 0,
                        expenses: [expense]
                    });
                }
            });

            return { ...state, months: updatedMonths };
        }
        case 'UPDATE_SETTINGS':
            return { ...state, settings: { ...state.settings, ...action.payload } };
        case 'ADD_CATEGORY':
            if (state.categories.includes(action.payload)) return state;
            return { ...state, categories: [...state.categories, action.payload] };
        case 'DELETE_CATEGORY':
            return { ...state, categories: state.categories.filter(c => c !== action.payload) };
        case 'EDIT_CATEGORY':
            const { oldName, newName } = action.payload;
            if (state.categories.includes(newName)) return state; // Prevent duplicates
            const updatedCategories = state.categories.map(c => c === oldName ? newName : c);
            return { ...state, categories: updatedCategories };
        default:
            return state;
    }
};

export const ExpenseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const initializer = (initial: ExpenseState): ExpenseState => {
        try {
            const storedData = localStorage.getItem(STORAGE_KEY);
            if (storedData) {
                const parsed = JSON.parse(storedData);
                if (Array.isArray(parsed)) {
                    return { ...initial, months: parsed };
                }
                return {
                    ...initial,
                    ...parsed,
                    settings: {
                        ...initial.settings,
                        ...(parsed.settings || {}),
                        theme: parsed.settings?.theme || initial.settings.theme
                    },
                    categories: parsed.categories || initial.categories
                };
            }
        } catch (error) {
            console.error('Failed to load data from localStorage:', error);
        }
        return initial;
    };

    const initialStateWithTheme: ExpenseState = {
        ...initialState,
        settings: {
            ...initialState.settings,
            theme: 'light'
        }
    };

    const [state, dispatch] = useReducer(expenseReducer, initialStateWithTheme, initializer);

    useEffect(() => {
        if (state.settings.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [state.settings.theme]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const getExpensesByMonth = (month: string) => {
        return state.months.find((m) => m.month === month)?.expenses || [];
    };

    const getMonthlyData = (month: string) => {
        return state.months.find((m) => m.month === month);
    };

    return (
        <ExpenseContext.Provider value={{ state, dispatch, getExpensesByMonth, getMonthlyData }}>
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpenseContext = () => {
    const context = useContext(ExpenseContext);
    if (context === undefined) {
        throw new Error('useExpenseContext must be used within an ExpenseProvider');
    }
    return context;
};

export const useExpenseState = () => {
    const { state, getExpensesByMonth, getMonthlyData } = useExpenseContext();
    return { state, getExpensesByMonth, getMonthlyData };
}

export const useExpenseDispatch = () => {
    const { dispatch } = useExpenseContext();
    return dispatch;
}
