import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useTheme } from 'next-themes';
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Subscriptions from "./pages/Subscriptions";
import RecurringExpenses from "./pages/RecurringExpenses";
import SplitExpenses from "./pages/SplitExpenses";
import Goals from "./pages/Goals";
import Profile from "./pages/Profile";
import FloatingMenu from "./components/FloatingMenu/FloatingMenu";
import { expenseService } from "./services/expenseService";

function App() {
  const { theme, setTheme } = useTheme();

  const handleQuickAddExpense = async (expenseData) => {
    try {
      await expenseService.create(expenseData);
      const shouldNavigate = window.confirm('Expense added successfully! Go to Expenses page?');
      if (shouldNavigate) {
        window.location.href = '/expenses';
      }
    } catch (err) {
      console.error(err);
      alert('Failed to add expense');
    }
  };

  const toggleDarkMode = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" />;
  };

  const FloatingMenuWrapper = () => {
    const location = useLocation();
    const publicPaths = ['/', '/login', '/register'];
    const shouldShowFloatingMenu = !publicPaths.includes(location.pathname);

    return shouldShowFloatingMenu ? (
      <FloatingMenu 
        onQuickAddExpense={handleQuickAddExpense}
        toggleDarkMode={toggleDarkMode}
        isDarkMode={theme === 'dark'}
      />
    ) : null;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/expenses"
          element={
            <PrivateRoute>
              <Expenses />
            </PrivateRoute>
          }
        />
        <Route
          path="/subscriptions"
          element={
            <PrivateRoute>
              <Subscriptions />
            </PrivateRoute>
          }
        />
        <Route
          path="/recurring-expenses"
          element={
            <PrivateRoute>
              <RecurringExpenses />
            </PrivateRoute>
          }
        />
        <Route
          path="/split-expenses"
          element={
            <PrivateRoute>
              <SplitExpenses />
            </PrivateRoute>
          }
        />
        <Route
          path="/goals"
          element={
            <PrivateRoute>
              <Goals />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>
      
      <FloatingMenuWrapper />
    </Router>
  );
}

export default App;