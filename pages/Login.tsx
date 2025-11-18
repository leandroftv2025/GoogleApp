
import React from 'react';
import { UserRole, User } from '../types';
import { mockUsers } from '../data/mockData';


interface LoginProps {
    onLogin: (user: User) => void;
}

const SocialButton: React.FC<{ icon: string; label: string }> = ({ icon, label }) => (
    <button className="w-full flex items-center justify-center py-3 px-4 border border-white/20 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300">
        <img src={icon} alt={`${label} logo`} className="w-6 h-6 mr-3" />
        <span className="font-medium">{label}</span>
    </button>
);

const Login: React.FC<LoginProps> = ({ onLogin }) => {

    const handleAdminLogin = () => {
        const adminUser = mockUsers.find(u => u.role === UserRole.Admin);
        if (adminUser) {
            onLogin(adminUser);
        }
    };

    const handleCommercialLogin = () => {
        // Log in as the first commercial user for demonstration
        const commercialUser = mockUsers.find(u => u.role === UserRole.Commercial);
        if (commercialUser) {
            onLogin(commercialUser);
        }
    };

    return (
        <div className="min-h-screen bg-brand-primary text-brand-text flex items-center justify-center p-4 bg-[url('https://picsum.photos/1920/1080?blur=5')] bg-cover bg-center">
            <div className="absolute inset-0 bg-brand-primary/80 backdrop-blur-md"></div>
            <div className="w-full max-w-md p-8 space-y-8 bg-brand-secondary/70 border border-white/10 rounded-2xl shadow-glass backdrop-blur-xl z-10 animate-fade-in">
                 <div className="text-center">
                    <h1 className="text-4xl font-bold text-white tracking-wider">
                        Knivet
                    </h1>
                    <p className="mt-2 text-brand-text-secondary">Faça login para gerenciar suas oportunidades.</p>
                </div>

                <div className="space-y-4">
                    <SocialButton icon="https://www.svgrepo.com/show/475656/google-color.svg" label="Entrar com Google" />
                    <SocialButton icon="https://www.svgrepo.com/show/303139/apple-black-logo.svg" label="Entrar com Apple" />
                    <SocialButton icon="https://www.svgrepo.com/show/508658/microsoft.svg" label="Entrar com Microsoft" />
                </div>
                
                <div className="flex items-center justify-center space-x-2">
                  <span className="h-px w-16 bg-white/20"></span>
                  <span className="text-brand-text-secondary font-medium">OU</span>
                  <span className="h-px w-16 bg-white/20"></span>
                </div>

                <form className="space-y-6">
                     <div>
                        <label htmlFor="email" className="text-sm font-medium text-brand-text-secondary block mb-2">Email</label>
                        <input type="email" name="email" id="email" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" placeholder="seu@email.com" />
                    </div>
                     <div>
                        <label htmlFor="password_" className="text-sm font-medium text-brand-text-secondary block mb-2">Senha</label>
                        <input type="password" name="password" id="password" placeholder="••••••••" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                    </div>
                    <div className="flex items-center justify-between">
                        <a href="#" className="text-sm text-brand-accent hover:underline">Esqueceu a senha?</a>
                    </div>
                    <button type="button" onClick={handleAdminLogin} className="w-full py-3 px-4 bg-brand-accent hover:bg-brand-accent-hover rounded-lg font-semibold text-white transition-all duration-300 shadow-lg shadow-brand-accent/30">
                        Entrar com E-mail (Admin)
                    </button>
                    <button type="button" onClick={handleCommercialLogin} className="w-full py-3 px-4 bg-transparent border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white rounded-lg font-semibold transition-all duration-300">
                        Entrar com E-mail (Comercial)
                    </button>
                </form>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Login;