import React from 'react';
import { AlertTriangle, Calendar, X } from 'lucide-react';

interface MonthConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirmSwitch: () => void;
    onConfirmCurrent: () => void;
    currentMonth: string;
    targetMonth: string;
    targetDate: string;
}

export const MonthConfirmationModal: React.FC<MonthConfirmationModalProps> = ({
    isOpen,
    onClose,
    onConfirmSwitch,
    onConfirmCurrent,
    currentMonth,
    targetMonth,
    targetDate, // Format YYYY-MM-DD
}) => {
    if (!isOpen) return null;

    const formatDate = (dateStr: string) => {
        const [y, m, d] = dateStr.split('-');
        return `${m}/${d}/${y}`;
    };

    const formatMonth = (yyyyMM: string) => {
        const [y, m] = yyyyMM.split('-');
        const date = new Date(Number(y), Number(m) - 1);
        return date.toLocaleDateString('default', { month: 'long', year: 'numeric' });
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md p-6 border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-full text-yellow-600 dark:text-yellow-400">
                        <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">Date Mismatch</h3>
                        <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-3">
                            <p>
                                You are viewing <span className="font-semibold">{formatMonth(currentMonth)}</span>,
                                but you're trying to add an expense for <span className="font-semibold">{formatDate(targetDate)}</span>.
                            </p>
                            <p>How would you like to proceed?</p>
                        </div>

                        <div className="mt-6 flex flex-col gap-3">
                            <button
                                onClick={onConfirmSwitch}
                                className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                            >
                                <Calendar className="h-4 w-4" />
                                Switch to {formatMonth(targetMonth)} & Add
                            </button>

                            <button
                                onClick={onConfirmCurrent}
                                className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 font-medium transition-colors"
                            >
                                Add to Current View ({formatMonth(currentMonth)})
                            </button>

                            <button
                                onClick={onClose}
                                className="w-full px-4 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 font-medium transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <X className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};
