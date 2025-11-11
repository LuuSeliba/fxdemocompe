
import React, { useContext } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LeaderboardPage from './pages/LeaderboardPage';
import FaqPage from './pages/FaqPage';
import UserDashboardPage from './pages/UserDashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

const AppRoutes: React.FC = () => {
    const auth = useContext(AuthContext);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/leaderboard" element={<LeaderboardPage />} />
                    <Route path="/faq" element={<FaqPage />} />
                    <Route path="/admin/login" element={<AdminLoginPage />} />

                    {/* User Protected Route */}
                    <Route element={<ProtectedRoute isAllowed={!!auth?.user} redirectTo="/" />}>
                        <Route path="/dashboard" element={<UserDashboardPage />} />
                    </Route>

                    {/* Admin Protected Route */}
                    <Route element={<ProtectedRoute isAllowed={!!auth?.isAdmin} redirectTo="/admin/login" />}>
                        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                    </Route>
                </Routes>
            </main>
            <Footer />
        </div>
    );
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <AuthProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
      </AuthProvider>
    </DataProvider>
  );
};

export default App;
