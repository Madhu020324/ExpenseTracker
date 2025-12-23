import * as XLSX from 'xlsx';
import type { Expense, ExpenseState } from '../types/expense';

interface ValidatedData {
    valid: Expense[];
    invalid: any[];
}

export const parseExcelFile = async (file: File): Promise<any[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                const workbook = XLSX.read(data, { type: 'binary', cellDates: true }); // cellDates: true forces date parsing

                let allExpenses: any[] = [];

                workbook.SheetNames.forEach(sheetName => {
                    if (sheetName === 'Summary') return; // Skip summary sheet

                    const sheet = workbook.Sheets[sheetName];
                    const sheetData = XLSX.utils.sheet_to_json(sheet, { defval: '' }); // defval ensures empty cells are present as empty strings if needed
                    allExpenses = [...allExpenses, ...sheetData];
                });

                resolve(allExpenses);
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsBinaryString(file);
    });
};

export const validateExpenseData = (data: any[]): ValidatedData => {
    const valid: Expense[] = [];
    const invalid: any[] = [];

    data.forEach((row, index) => {
        // Basic validation logic
        // Expect columns: Date, Amount, Category, Description (case insensitive keys hopefully, but let's assume standard)
        // We can normalize keys if needed, but for MVP strict keys: Date, Amount, Category, Description

        // Helper to find value regardless of case
        const getValue = (key: string) => {
            const rowKey = Object.keys(row).find(k => k.toLowerCase() === key.toLowerCase());
            return rowKey ? row[rowKey] : undefined;
        };

        const dateVal = getValue('date');
        const amountVal = getValue('amount');
        const categoryVal = getValue('category');
        const descriptionVal = getValue('description');

        let isValid = true;
        let parsedDate = '';

        // Validate Date
        if (!dateVal) isValid = false;
        else {
            try {
                // With cellDates: true, dateVal might effectively be a Date object or a string
                let d: Date;
                if (dateVal instanceof Date) {
                    d = dateVal;
                } else {
                    d = new Date(dateVal);
                }

                // Check invalid date
                if (isNaN(d.getTime())) {
                    isValid = false;
                } else {
                    // Adjust for timezone offset if necessary to keep the date, or simplified:
                    // new Date() can shift due to timezone. 
                    // Best practice for date-only: formatted YYYY-MM-DD string.
                    // If it's a Date object from XLSX, it is usually local time adjusted.
                    // We simply want YYYY-MM-DD.
                    const year = d.getFullYear();
                    const month = String(d.getMonth() + 1).padStart(2, '0');
                    const day = String(d.getDate()).padStart(2, '0');
                    parsedDate = `${year}-${month}-${day}`;
                }
            } catch {
                isValid = false;
            }
        }

        // Validate Amount
        if (!amountVal || isNaN(Number(amountVal)) || Number(amountVal) <= 0) isValid = false;

        // Validate Compulsory Fields
        if (!categoryVal || !descriptionVal) isValid = false;

        if (isValid) {
            valid.push({
                id: crypto.randomUUID(),
                date: parsedDate,
                amount: Number(amountVal),
                category: String(categoryVal),
                description: String(descriptionVal),
                paymentMethod: getValue('payment method') || getValue('paymentmethod') || undefined,
                notes: getValue('notes') || undefined
            });
        } else {
            invalid.push({ ...row, _rowIndex: index + 2 }); // Excel row index approximation
        }
    });

    return { valid, invalid };
};

// Helper to get all months for a specific year
const getMonthsForYear = (year: number) => {
    return Array.from({ length: 12 }, (_, i) => {
        const month = String(i + 1).padStart(2, '0');
        return `${year}-${month}`;
    });
};

export const generateExcelWorkbook = (state: ExpenseState, selectedViewMonth: string) => {
    const wb = XLSX.utils.book_new();
    const currentYear = new Date().getFullYear();
    const viewYear = parseInt(selectedViewMonth.split('-')[0], 10);
    const isFutureYear = viewYear > currentYear;

    // Determine target year for monthly sheets
    const targetYear = isFutureYear ? currentYear : viewYear;
    const targetMonths = getMonthsForYear(targetYear);

    // 1. Summary Sheet (If Future Year)
    if (isFutureYear) {
        // Aggregate ALL expenses by month
        const summaryData = state.months.map(m => ({
            Month: m.month,
            TotalExpenses: m.expenses.reduce((sum, e) => sum + e.amount, 0)
        })).sort((a, b) => a.Month.localeCompare(b.Month));

        const totalExpenses = summaryData.reduce((sum, r) => sum + r.TotalExpenses, 0);
        summaryData.push({ Month: 'TOTAL', TotalExpenses: totalExpenses });

        const summarySheet = XLSX.utils.json_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, summarySheet, 'Summary');
    }

    // 2. Monthly Sheets (For targetYear)
    targetMonths.forEach(monthStr => {
        // Find data for this month in state
        const monthData = state.months.find(m => m.month === monthStr);
        const expenses = monthData ? monthData.expenses : [];

        if (expenses.length > 0) {
            const sheetData = expenses.map(e => ({
                Date: e.date,
                Category: e.category,
                Description: e.description,
                Amount: e.amount,
                Method: e.paymentMethod,
                Notes: e.notes
            }));
            const sheet = XLSX.utils.json_to_sheet(sheetData);
            XLSX.utils.book_append_sheet(wb, sheet, monthStr);
        } else {
            // Requirement says "12 sheets... with detailed expenses only".
            // If empty, create empty sheet for completeness.
            const sheet = XLSX.utils.json_to_sheet([]);
            XLSX.utils.book_append_sheet(wb, sheet, monthStr);
        }
    });

    const fileName = isFutureYear
        ? `Expense_Summary_Report_${currentYear}.xlsx`
        : `Expense_Report_${targetYear}.xlsx`;

    XLSX.writeFile(wb, fileName);
};
