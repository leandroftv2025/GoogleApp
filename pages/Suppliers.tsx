
import React from 'react';
import { mockSuppliers } from '../data/mockData';
import { EditIcon, TrashIcon, PlusIcon } from '../components/Icons';

const Suppliers: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Fornecedores</h1>
                <p className="text-brand-text-secondary mt-1">Gerencie sua lista de fornecedores.</p>
            </div>
            <div className="flex justify-end">
                <button className="flex items-center justify-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold rounded-lg transition-colors">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Novo Fornecedor
                </button>
            </div>
            <div className="bg-brand-secondary/50 border border-white/10 rounded-xl shadow-glass backdrop-blur-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-brand-secondary/50">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Nome</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Contato</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Região de Atuação</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockSuppliers.map(supplier => (
                                <tr key={supplier.id} className="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white font-medium">{supplier.name}</td>
                                    <td className="p-4 text-brand-text-secondary">{supplier.contact}</td>
                                    <td className="p-4 text-brand-text-secondary">{supplier.region}</td>
                                    <td className="p-4 text-right">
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

export default Suppliers;
