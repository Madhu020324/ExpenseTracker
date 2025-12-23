import { PreferencesSection } from './components/PreferencesSection';
import { CategoryManager } from './components/CategoryManager';
import { PrivacySection } from './components/PrivacySection';

export const SettingsPage = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors">Settings</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">Manage your preferences and application data.</p>
            </div>

            <PreferencesSection />
            <CategoryManager />
            <PrivacySection />
        </div>
    );
};
