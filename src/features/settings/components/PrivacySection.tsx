import { ShieldCheck } from 'lucide-react';

export const PrivacySection = () => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
            <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Privacy & Data Storage</h2>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <p>
                    Your privacy is important to us. This application operates entirely <strong>locally on your device</strong>.
                </p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>All financial data is stored in your browser's persistent storage (LocalStorage).</li>
                    <li>No data is ever sent to external servers or the cloud.</li>
                    <li>Because data is local, clearing your browser cache may result in data loss. We verify exporting your data regularly.</li>
                </ul>
            </div>
        </div>
    );
};
