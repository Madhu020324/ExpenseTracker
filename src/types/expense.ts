import type { Dispatch } from 'react';

export interface Expense {
    id: string; // UUID or unique string
    date: string; // ISO date string (e.g. '2025-12-01')
    description: string;
    category: string;
    amount: number;
    paymentMethod?: string;
    notes?: string;
}

export interface MonthlyData {
    month: string; // 'YYYY-MM', e.g., '2025-12'
    income: number;
    expenses: Expense[];
}

export interface AppSettings {
    currency: string;
    dateFormat: string;
    theme: 'light' | 'dark';
}

export type Category = string;

export interface ExpenseState {
    months: MonthlyData[];
    settings: AppSettings;
    categories: Category[];
}

export type ExpenseAction =
    | { type: 'ADD_EXPENSE'; payload: { month: string; expense: Expense } }
    | { type: 'EDIT_EXPENSE'; payload: { month: string; expense: Expense } }
    | { type: 'DELETE_EXPENSE'; payload: { month: string; expenseId: string } }
    | { type: 'LOAD_DATA'; payload: ExpenseState }
    | { type: 'BATCH_ADD_EXPENSES'; payload: Expense[] }
    | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
    | { type: 'ADD_CATEGORY'; payload: string }
    | { type: 'DELETE_CATEGORY'; payload: string }
    | { type: 'EDIT_CATEGORY'; payload: { oldName: string; newName: string } };

export interface ExpenseContextType {
    state: ExpenseState;
    dispatch: Dispatch<ExpenseAction>;
    getExpensesByMonth: (month: string) => Expense[];
    getMonthlyData: (month: string) => MonthlyData | undefined;
}
