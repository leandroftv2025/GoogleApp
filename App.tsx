import React, { useState, useCallback } from 'react';
import { User, Page } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Users from './pages/Users';
import Products from './pages/Products';
import Suppliers from './pages/Suppliers';
import Settings from './pages/Settings';
import Login from './pages/Login';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    
    const handleLogin = useCallback((user: User) => {
        setCurrentUser(user);
        setCurrentPage('Dashboard');
    }, []);

    const handleLogout = useCallback(() => {
        setCurrentUser(null);
    }, []);

    const renderPage = () => {
        if (!currentUser) return null;
        switch (currentPage) {
            case 'Dashboard':
                return <Dashboard currentUser={currentUser} />;
            case 'Clientes':
                return <Clients currentUser={currentUser} />;
            case 'Usuários':
                return <Users />;
            case 'Produtos':
                return <Products />;
            case 'Fornecedores':
                return <Suppliers />;
            case 'Configuração':
                return <Settings />;
            default:
                return <Dashboard currentUser={currentUser} />;
        }
    };

    if (!currentUser) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="flex h-screen bg-brand-primary text-brand-text font-sans">
            <Sidebar 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
                currentUser={currentUser}
                isOpen={isSidebarOpen}
                setIsOpen={setSidebarOpen}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onLogout={handleLogout} currentUser={currentUser} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-brand-primary p-4 sm:p-6 lg:p-8">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
};

export default App;