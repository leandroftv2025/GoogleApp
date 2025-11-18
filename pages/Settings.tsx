
import React from 'react';

const Settings: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Configurações</h1>
                <p className="text-brand-text-secondary mt-1">Todas as configurações possíveis da aplicação.</p>
            </div>
            <div className="bg-brand-secondary/50 border border-white/10 rounded-xl shadow-glass backdrop-blur-lg p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Configurações Gerais</h2>
                <div className="space-y-6 max-w-lg">
                    <div>
                        <label htmlFor="companyName" className="text-sm font-medium text-brand-text-secondary block mb-2">Nome da Empresa</label>
                        <input type="text" id="companyName" defaultValue="K-Gestion CRM" className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"/>
                    </div>
                     <div>
                        <label htmlFor="notifications" className="text-sm font-medium text-brand-text-secondary block mb-2">Notificações por Email</label>
                        <div className="flex items-center">
                            <input id="notifications" type="checkbox" defaultChecked className="w-4 h-4 text-brand-accent bg-gray-700 border-gray-600 rounded focus:ring-brand-accent"/>
                            <label htmlFor="notifications" className="ml-2 text-sm font-medium text-brand-text">Ativar</label>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="theme" className="text-sm font-medium text-brand-text-secondary block mb-2">Tema</label>
                        <select id="theme" className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                            <option>Escuro (Padrão)</option>
                            <option disabled>Claro (Em breve)</option>
                        </select>
                    </div>
                     <div className="pt-4">
                         <button className="px-6 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold transition-colors">
                            Salvar Alterações
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
