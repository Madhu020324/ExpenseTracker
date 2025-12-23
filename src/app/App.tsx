
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { ExpenseProvider } from '../context/ExpenseContext';

const App = () => {
    return (
        <ExpenseProvider>
            <RouterProvider router={router} />
        </ExpenseProvider>
    );
};

export default App;
