
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { mockUsers } from '../data/mockData';
import { SpinnerIcon, GoogleIcon, AppleIcon, MicrosoftIcon } from '../components/Icons';


interface LoginProps {
    onLogin: (user: User) => void;
}

const SocialButton: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; isLoading?: boolean }> = ({ icon, label, onClick, isLoading }) => (
    <button 
        onClick={onClick}
        disabled={isLoading}
        className="w-full flex items-center justify-center py-3 px-4 border border-white/20 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
        {isLoading ? <SpinnerIcon className="w-6 h-6 mr-3 text-white" /> : <div className="w-6 h-6 mr-3 flex items-center justify-center">{icon}</div>}
        <span className="font-medium text-white">{label}</span>
    </button>
);

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState<string | null>(null);

    const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleBlur = () => {
        if (email && !validateEmail(email)) {
            setEmailError('Formato de email inválido.');
        } else {
            setEmailError('');
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (emailError) setEmailError('');
        if (error) setError('');
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (error) setError('');
    }

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;
        
        setIsLoading(true);
        setError('');

        // Production simulation: Latency check for credentials
        setTimeout(() => {
            const user = mockUsers.find(u => u.email === email);
            if (user) {
                onLogin(user);
            } else {
                setError('Credenciais inválidas. Verifique seu e-mail e senha.');
                setIsLoading(false);
            }
        }, 1500);
    };

    const handleSocialLogin = (provider: string, userEmail: string) => {
        setSocialLoading(provider);
        
        // Production simulation: Provider redirection and token exchange latency
        setTimeout(() => {
             const user = mockUsers.find(u => u.email === userEmail);
             if (user) {
                 onLogin(user);
             } else {
                 // Fallback for demo purposes if the specific mock user is deleted
                 // In a real app, this would redirect to registration
                 onLogin(mockUsers[0]); 
             }
             setSocialLoading(null);
        }, 2000);
    }

    const isFormValid = email && password && !emailError;

    return (
        <div className="relative min-h-[100dvh] w-full overflow-hidden flex items-center justify-center p-4">
             {/* Fixed Background Layer to prevent cropping on mobile scroll */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                    alt="Background" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-primary/90 backdrop-blur-md"></div>
            </div>

            <div className="w-full max-w-md p-8 space-y-8 bg-brand-secondary/70 border border-white/10 rounded-2xl shadow-glass backdrop-blur-xl z-10 animate-fade-in my-auto">
                 <div className="text-center">
                    <h1 className="text-4xl font-bold text-white tracking-wider">
                        Knivet
                    </h1>
                    <p className="mt-2 text-brand-text-secondary">Faça login para gerenciar suas oportunidades.</p>
                </div>

                <div className="space-y-4">
                    <SocialButton 
                        isLoading={socialLoading === 'google'}
                        onClick={() => handleSocialLogin('google', 'admin@knivet.com')}
                        icon={<GoogleIcon className="w-full h-full" />}
                        label="Continuar com Google" 
                    />
                    <SocialButton 
                        isLoading={socialLoading === 'apple'}
                        onClick={() => handleSocialLogin('apple', 'usuario.a@knivet.com')}
                        icon={<AppleIcon className="w-full h-full" />}
                        label="Continuar com Apple" 
                    />
                    <SocialButton 
                        isLoading={socialLoading === 'microsoft'}
                        onClick={() => handleSocialLogin('microsoft', 'maria.oliveira@knivet.com')}
                        icon={<MicrosoftIcon className="w-full h-full" />}
                        label="Continuar com Microsoft" 
                    />
                </div>
                
                <div className="flex items-center justify-center space-x-2">
                  <span className="h-px w-16 bg-white/20"></span>
                  <span className="text-brand-text-secondary font-medium text-sm">OU</span>
                  <span className="h-px w-16 bg-white/20"></span>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                     <div>
                        <label htmlFor="email" className="text-sm font-medium text-brand-text-secondary block mb-2">Email Corporativo</label>
                        <input 
                            type="email" 
                            id="email" 
                            value={email}
                            onChange={handleEmailChange}
                            onBlur={handleBlur}
                            className={`w-full px-4 py-3 bg-white/5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-colors text-white placeholder-gray-500 ${emailError ? 'border-red-500' : 'border-white/20'}`} 
                            placeholder="nome@empresa.com" 
                        />
                        {emailError && <p className="text-red-400 text-xs mt-1">{emailError}</p>}
                    </div>
                     <div>
                        <label htmlFor="password" className="text-sm font-medium text-brand-text-secondary block mb-2">Senha</label>
                        <input 
                            type="password" 
                            id="password" 
                            value={password}
                            onChange={handlePasswordChange}
                            placeholder="••••••••" 
                            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-colors text-white placeholder-gray-500" 
                        />
                    </div>
                    
                    {error && <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center animate-shake">{error}</div>}

                    <div className="flex items-center justify-between">
                        <a href="#" className="text-sm text-brand-accent hover:text-brand-accent-hover transition-colors">Esqueceu a senha?</a>
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={!isFormValid || isLoading}
                        className="w-full py-3 px-4 bg-brand-accent hover:bg-brand-accent-hover disabled:bg-brand-accent/50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-all duration-300 shadow-lg shadow-brand-accent/30 flex justify-center items-center"
                    >
                        {isLoading ? <SpinnerIcon className="w-5 h-5 animate-spin" /> : 'Entrar'}
                    </button>
                </form>
                <div className="text-center text-xs text-brand-text-secondary pt-4 border-t border-white/10">
                    <p>Ambiente Seguro &copy; 2025 Knivet CRM</p>
                </div>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
                    20%, 40%, 60%, 80% { transform: translateX(4px); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
                .animate-shake {
                    animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
                }
            `}</style>
        </div>
    );
};

export default Login;
