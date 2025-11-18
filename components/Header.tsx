import React from 'react';
import { User } from '../types';
import { SearchIcon, NotificationIcon, LogoutIcon, MenuIcon } from './Icons';

interface HeaderProps {
    onLogout: () => void;
    currentUser: User;
    toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout, currentUser, toggleSidebar }) => {
    return (
        <header className="sticky top-0 z-20 bg-brand-primary/80 backdrop-blur-lg border-b border-white/10">
            <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center">
                    <button onClick={toggleSidebar} className="lg:hidden mr-4 text-brand-text-secondary hover:text-white">
                        <MenuIcon className="w-6 h-6" />
                    </button>
                    <div className="relative hidden md:block">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                        <input
                            type="text"
                            placeholder="Pesquisar propriedades, contratos, clientes..."
                            className="w-full max-w-xs pl-10 pr-4 py-2 bg-brand-secondary border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent text-white"
                        />
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="relative text-brand-text-secondary hover:text-white transition-colors">
                        <NotificationIcon className="w-6 h-6" />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                    </button>
                    
                    <div className="flex items-center">
                         <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center font-bold text-white ring-2 ring-brand-accent/50">
                            {currentUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="hidden sm:block ml-3">
                           <p className="text-sm font-semibold text-white">{currentUser.name}</p>
                            <p className="text-xs text-brand-text-secondary">{currentUser.role}</p>
                        </div>
                    </div>

                    <button
                        onClick={onLogout}
                        className="p-2 text-brand-text-secondary hover:text-white hover:bg-brand-secondary rounded-full transition-colors"
                        title="Sair"
                    >
                        <LogoutIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;