import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, BarChart3, Settings, X, Sun, Moon } from 'lucide-react';
import { useExpenseDispatch, useExpenseState } from '../../context/ExpenseContext';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/expenses', label: 'Expenses', icon: Wallet },
    { path: '/insights', label: 'Insights', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
    // Base classes: fixed width, styling
    // Desktop: standard fixed sidebar
    // Mobile: fixed full height, controlled by isOpen, with z-index
    const { state } = useExpenseState();
    const dispatch = useExpenseDispatch();
    const isDark = state.settings.theme === 'dark';

    const sidebarClasses = `
        w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 
        flex flex-col h-full transition-transform duration-200 ease-in-out
        fixed left-0 top-0 z-40
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `;

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
                    onClick={onClose}
                />
            )}

            <aside className={sidebarClasses}>
                <div className="p-6 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                        <Wallet className="h-8 w-8" />
                        ExpenseTracker
                    </h2>
                    {/* Close button for mobile */}
                    <button
                        onClick={onClose}
                        className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        aria-label="Close menu"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onClose} // Auto-close on navigation (mobile)
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive
                                    ? 'bg-primary text-white shadow-md'
                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary dark:hover:text-primary'
                                }`
                            }
                        >
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex flex-col gap-4">
                    <button
                        onClick={() => dispatch({ type: 'UPDATE_SETTINGS', payload: { theme: isDark ? 'light' : 'dark' } })}
                        className="flex items-center gap-3 px-4 py-2 w-full text-left rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary dark:hover:text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        <span className="font-medium">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>
                    <div className="text-xs text-center text-gray-400 dark:text-gray-500">
                        © 2025 ExpenseTracker
                    </div>
                </div>
            </aside>
        </>
    );
};
