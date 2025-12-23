import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { ExpensesPage } from '../features/expenses/ExpensesPage';
import { InsightsPage } from '../features/insights/InsightsPage';
import { SettingsPage } from '../features/settings/SettingsPage';

export const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <DashboardPage />,
            },
            {
                path: '/expenses',
                element: <ExpensesPage />,
            },
            {
                path: '/insights',
                element: <InsightsPage />,
            },
            {
                path: '/settings',
                element: <SettingsPage />,
            },
        ],
    },
]);
