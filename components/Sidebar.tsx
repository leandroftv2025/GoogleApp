
import React from 'react';
import { Page, User, UserRole } from '../types';
import { DashboardIcon, ClientsIcon, UsersIcon, ProductsIcon, SuppliersIcon, SettingsIcon, LogoutIcon } from './Icons';

interface SidebarProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    currentUser: User;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: Page;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    return (
        <li>
            <a
                href="#"
                onClick={(e) => {
                    e.preventDefault();
                    onClick();
                }}
                className={`flex items-center p-3 my-1 rounded-lg transition-all duration-200 ${
                    isActive
                        ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/30'
                        : 'text-brand-text-secondary hover:bg-brand-secondary hover:text-white'
                }`}
            >
                {icon}
                <span className="ml-4 font-medium">{label}</span>
            </a>
        </li>
    );
};


const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, currentUser, isOpen, setIsOpen }) => {
    
    const adminPages: Page[] = ['Dashboard', 'Clientes', 'Usuários', 'Produtos', 'Fornecedores', 'Configuração'];
    const commercialPages: Page[] = ['Dashboard', 'Clientes'];

    const availablePages = currentUser.role === UserRole.Admin ? adminPages : commercialPages;

    const pageIcons: Record<Page, React.ReactNode> = {
        'Dashboard': <DashboardIcon className="w-6 h-6" />,
        'Clientes': <ClientsIcon className="w-6 h-6" />,
        'Usuários': <UsersIcon className="w-6 h-6" />,
        'Produtos': <ProductsIcon className="w-6 h-6" />,
        'Fornecedores': <SuppliersIcon className="w-6 h-6" />,
        'Configuração': <SettingsIcon className="w-6 h-6" />,
        'Perfil': <UsersIcon className="w-6 h-6" />,
    };

    const handleNavigation = (page: Page) => {
        setCurrentPage(page);
        if (window.innerWidth < 1024) {
            setIsOpen(false);
        }
    }

    return (
        <>
            <div className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
            <aside className={`fixed top-0 left-0 z-40 w-64 h-screen bg-brand-primary border-r border-white/10 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:relative`}>
                <div className="flex items-center justify-center h-20 border-b border-white/10">
                    <h1 className="text-2xl font-bold text-white tracking-wider">
                        Knivet
                    </h1>
                </div>

                <nav className="flex-1 px-4 py-6">
                    <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">Principal</p>
                    <ul>
                        {availablePages.map((page) => (
                            <NavItem
                                key={page}
                                icon={pageIcons[page]}
                                label={page}
                                isActive={currentPage === page}
                                onClick={() => handleNavigation(page)}
                            />
                        ))}
                    </ul>
                </nav>

                <div className="px-4 py-6 border-t border-white/10">
                    <div className="flex items-center p-3 rounded-lg bg-brand-secondary">
                        <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center font-bold text-white">
                            {currentUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-semibold text-white">{currentUser.name}</p>
                            <p className="text-xs text-brand-text-secondary">{currentUser.role}</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
