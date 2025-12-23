import { useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { ImportModal } from './ImportModal';
import { generateExcelWorkbook } from '../../utils/excelUtils';
import { useExpenseState } from '../../context/ExpenseContext';

interface DataControlsProps {
    currentMonth: string;
}

export const DataControls: React.FC<DataControlsProps> = ({ currentMonth }) => {
    const { state } = useExpenseState();
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);

    const handleExport = () => {
        generateExcelWorkbook(state, currentMonth);
    };

    return (
        <>
            <div className="flex gap-2">
                <button
                    onClick={() => setIsImportModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <Upload className="h-4 w-4" />
                    Import
                </button>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <Download className="h-4 w-4" />
                    Export
                </button>
            </div>

            <ImportModal
                isOpen={isImportModalOpen}
                onClose={() => setIsImportModalOpen(false)}
            />
        </>
    );
};
