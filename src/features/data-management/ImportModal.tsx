import { useState, useRef } from 'react';
import { Upload, X, AlertCircle, CheckCircle, FileSpreadsheet } from 'lucide-react';
import { parseExcelFile, validateExpenseData } from '../../utils/excelUtils';
import { useExpenseDispatch } from '../../context/ExpenseContext';
import type { Expense } from '../../types/expense';

interface ImportModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({ isOpen, onClose }) => {
    const dispatch = useExpenseDispatch();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [file, setFile] = useState<File | null>(null);
    const [previewData, setPreviewData] = useState<{ valid: Expense[]; invalid: any[] } | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    if (!isOpen) return null;

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setIsProcessing(true);
            try {
                const rawData = await parseExcelFile(selectedFile);
                const validated = validateExpenseData(rawData);
                setPreviewData(validated);
            } catch (error) {
                console.error('Failed to parse excel:', error);
                alert('Failed to parse file. Ensure it is a valid Excel file.');
            } finally {
                setIsProcessing(false);
            }
        }
    };

    const handleImport = () => {
        if (previewData && previewData.valid.length > 0) {
            dispatch({ type: 'BATCH_ADD_EXPENSES', payload: previewData.valid });
            onClose();
            // Reset state
            setFile(null);
            setPreviewData(null);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col transition-colors">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50 rounded-t-xl">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                        <FileSpreadsheet className="h-6 w-6 text-green-600" />
                        Import Expenses
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 border dark:border-gray-600 rounded-lg p-1 hover:bg-white dark:hover:bg-gray-700 transition-all">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto flex-1">
                    {!previewData ? (
                        <div
                            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${isProcessing ? 'bg-gray-50 dark:bg-gray-900/30 border-gray-300 dark:border-gray-600 cursor-wait' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/30'
                                }`}
                            onClick={() => !isProcessing && fileInputRef.current?.click()}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept=".xlsx, .xls"
                                onChange={handleFileChange}
                                disabled={isProcessing}
                            />
                            <div className="mx-auto bg-blue-50 dark:bg-blue-900/20 w-16 h-16 rounded-full flex items-center justify-center text-primary mb-4">
                                <Upload className={`h-8 w-8 ${isProcessing ? 'animate-bounce' : ''}`} />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                                {isProcessing ? 'Processing File...' : (file ? file.name : 'Click to upload Excel file')}
                            </h3>
                            {!isProcessing && !file && (
                                <>
                                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Supported formats: .xlsx, .xls</p>
                                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">Expected columns: Date, Amount, Category, Description</p>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Stats */}
                            <div className="flex gap-4">
                                <div className="flex-1 bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-100 dark:border-green-900/30">
                                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-semibold mb-1">
                                        <CheckCircle className="h-4 w-4" />
                                        Valid Rows
                                    </div>
                                    <p className="text-2xl font-bold text-green-800 dark:text-green-300">{previewData.valid.length}</p>
                                </div>
                                <div className="flex-1 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/30">
                                    <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-semibold mb-1">
                                        <AlertCircle className="h-4 w-4" />
                                        Invalid Rows
                                    </div>
                                    <p className="text-2xl font-bold text-red-800 dark:text-red-300">{previewData.invalid.length}</p>
                                </div>
                            </div>

                            {/* Preview Table */}
                            <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                                        <tr>
                                            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Status</th>
                                            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Date</th>
                                            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Category</th>
                                            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Description</th>
                                            <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {previewData.valid.slice(0, 5).map((row, i) => (
                                            <tr key={`valid-${i}`} className="bg-white dark:bg-gray-800">
                                                <td className="px-4 py-2 text-green-600 dark:text-green-400 font-medium">Valid</td>
                                                <td className="px-4 py-2 text-gray-800 dark:text-gray-200">{row.date}</td>
                                                <td className="px-4 py-2 text-gray-800 dark:text-gray-200">{row.category}</td>
                                                <td className="px-4 py-2 text-gray-800 dark:text-gray-200">{row.description}</td>
                                                <td className="px-4 py-2 text-gray-800 dark:text-gray-200">${row.amount.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                        {previewData.invalid.slice(0, 5).map((row, i) => (
                                            <tr key={`invalid-${i}`} className="bg-red-50 dark:bg-red-900/10">
                                                <td className="px-4 py-2 text-red-600 dark:text-red-400 font-medium">Invalid</td>
                                                <td className="px-4 py-2 text-gray-400 dark:text-gray-500">{row.Date || row.date || '-'}</td>
                                                <td className="px-4 py-2 text-gray-400 dark:text-gray-500">{row.Category || row.category || '-'}</td>
                                                <td className="px-4 py-2 text-gray-400 dark:text-gray-500">{row.Description || row.description || '-'}</td>
                                                <td className="px-4 py-2 text-gray-400 dark:text-gray-500">{row.Amount || row.amount || '-'}</td>
                                            </tr>
                                        ))}
                                        {(previewData.valid.length + previewData.invalid.length) > 10 && (
                                            <tr>
                                                <td colSpan={5} className="px-4 py-3 text-center text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 italic">
                                                    ...and {previewData.valid.length + previewData.invalid.length - 10} more rows
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 rounded-b-xl flex justify-end gap-3">
                    <button
                        onClick={() => { setFile(null); setPreviewData(null); }}
                        className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors"
                    >
                        {previewData ? 'Reset' : 'Cancel'}
                    </button>
                    {previewData && (
                        <button
                            onClick={handleImport}
                            disabled={previewData.valid.length === 0}
                            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        >
                            Import {previewData.valid.length} Rows
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
