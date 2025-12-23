import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';

interface InsightRow {
    category: string;
    amount: number;
    percentage: number;
    count: number;
}

interface InsightsTableProps {
    data: InsightRow[];
}

type SortField = 'category' | 'amount' | 'count';
type SortDirection = 'asc' | 'desc';

export const InsightsTable: React.FC<InsightsTableProps> = ({ data }) => {
    const [sortField, setSortField] = useState<SortField>('amount');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('desc');
        }
    };

    const sortedData = [...data].sort((a, b) => {
        const multiplier = sortDirection === 'asc' ? 1 : -1;
        if (sortField === 'category') {
            return multiplier * a.category.localeCompare(b.category);
        }
        return multiplier * (a[sortField] - b[sortField]);
    });

    const SortIcon = ({ field }: { field: SortField }) => (
        <span className={`inline-block ml-1 transition-opacity ${sortField === field ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}>
            <ArrowUpDown className="h-3 w-3" />
        </span>
    );

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                        <tr>
                            <th
                                className="px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer group hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => handleSort('category')}
                            >
                                Category <SortIcon field="category" />
                            </th>
                            <th
                                className="px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer group hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-right"
                                onClick={() => handleSort('count')}
                            >
                                Transactions <SortIcon field="count" />
                            </th>
                            <th
                                className="px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer group hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-right"
                                onClick={() => handleSort('amount')}
                            >
                                Total Amount <SortIcon field="amount" />
                            </th>
                            <th className="px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">
                                % of Total
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {sortedData.map((row) => (
                            <tr key={row.category} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-gray-200">{row.category}</td>
                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 text-right">{row.count}</td>
                                <td className="px-6 py-4 text-sm text-gray-800 dark:text-gray-200 font-semibold text-right">${row.amount.toFixed(2)}</td>
                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 text-right">{row.percentage.toFixed(1)}%</td>
                            </tr>
                        ))}
                        {sortedData.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-400 dark:text-gray-500">
                                    No transaction data available.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
