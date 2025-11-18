
import React from 'react';
import { mockUsers } from '../data/mockData';
import { UserRole } from '../types';
import { EditIcon, TrashIcon, CheckCircleIcon, PlusIcon } from '../components/Icons';


const Users: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Usuários</h1>
                <p className="text-brand-text-secondary mt-1">Gestão de usuários e suas permissões.</p>
            </div>
             <div className="flex justify-end">
                <button className="flex items-center justify-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold rounded-lg transition-colors">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Novo Usuário
                </button>
            </div>
            <div className="bg-brand-secondary/50 border border-white/10 rounded-xl shadow-glass backdrop-blur-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-brand-secondary/50">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Nome</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Email</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Função</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Região</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Status</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockUsers.map(user => (
                                <tr key={user.id} className="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white font-medium">{user.name}</td>
                                    <td className="p-4 text-brand-text-secondary">{user.email}</td>
                                    <td className="p-4 text-brand-text-secondary">{user.role}</td>
                                    <td className="p-4 text-brand-text-secondary">{user.region}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        {user.status === 'Pending Approval' && (
                                            <button className="p-2 text-brand-text-secondary hover:text-green-500"><CheckCircleIcon className="w-5 h-5"/></button>
                                        )}
                                        <button className="p-2 text-brand-text-secondary hover:text-brand-accent"><EditIcon className="w-5 h-5"/></button>
                                        <button className="p-2 text-brand-text-secondary hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Users;
