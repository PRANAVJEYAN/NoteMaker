import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './layouts/ProtectedRoute';
import routes from './routes';
import NavBar from './components/NavBar';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
            <Router>
              <NavBar />
              <main className="px-4 py-6 md:px-10 lg:px-16">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/login" element={<routes.Login />} />
                  <Route path="/register" element={<routes.Register />} />
                  <Route path="/dashboard" element={<ProtectedRoute><routes.Dashboard /></ProtectedRoute>} />
                  <Route path="/create" element={<ProtectedRoute><routes.CreateNote /></ProtectedRoute>} />
                  <Route path="/edit/:id" element={<ProtectedRoute><routes.EditNote /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><routes.Profile /></ProtectedRoute>} />
                  <Route path="*" element={<div className="mx-auto max-w-4xl py-24 text-center"><h1 className="text-3xl font-semibold">Page not found</h1><p className="mt-4 text-slate-600 dark:text-slate-300">Check the URL or return to the dashboard.</p></div>} />
                </Routes>
              </main>
            </Router>
          </div>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
