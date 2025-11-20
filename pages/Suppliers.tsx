
import React, { useState } from 'react';
import { mockSuppliers } from '../data/mockData';
import { Supplier } from '../types';
import { EditIcon, TrashIcon, PlusIcon } from '../components/Icons';
import Modal from '../components/Modal';

const SupplierForm: React.FC<{ 
    supplier?: Supplier | null; 
    onSave: (supplier: Supplier) => void; 
    onCancel: () => void 
}> = ({ supplier, onSave, onCancel }) => {
    const [formData, setFormData] = useState<Partial<Supplier>>(supplier || { region: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(formData.name) {
            onSave(formData as Supplier);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="text-sm font-medium text-brand-text-secondary">Nome do Fornecedor</label>
                <input name="name" value={formData.name || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
            </div>
            <div>
                <label className="text-sm font-medium text-brand-text-secondary">Contato (Email/Tel)</label>
                <input name="contact" value={formData.contact || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
            </div>
            <div>
                <label className="text-sm font-medium text-brand-text-secondary">Região de Atuação</label>
                <input name="region" value={formData.region || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-sm font-medium text-brand-text-secondary">Custo Padrão</label>
                    <input name="cost" type="number" value={formData.cost || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div>
                    <label className="text-sm font-medium text-brand-text-secondary">Prazo Médio</label>
                    <input name="deadline" value={formData.deadline || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors">Cancelar</button>
                <button type="submit" className="px-6 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold transition-colors">Salvar</button>
            </div>
        </form>
    );
};

const Suppliers: React.FC = () => {
    const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

    const handleSave = (supplier: Supplier) => {
        if (selectedSupplier) {
            setSuppliers(suppliers.map(s => s.id === supplier.id ? { ...supplier, id: s.id } : s));
        } else {
            setSuppliers([...suppliers, { ...supplier, id: Math.max(...suppliers.map(s => s.id), 0) + 1 }]);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if(confirm('Tem certeza que deseja excluir este fornecedor?')) {
            setSuppliers(suppliers.filter(s => s.id !== id));
        }
    };

    const openModal = (supplier?: Supplier) => {
        setSelectedSupplier(supplier || null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Fornecedores</h1>
                <p className="text-brand-text-secondary mt-1">Gerencie sua lista de fornecedores.</p>
            </div>
            <div className="flex justify-end">
                <button onClick={() => openModal()} className="flex items-center justify-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold rounded-lg transition-colors">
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
                            {suppliers.map(supplier => (
                                <tr key={supplier.id} className="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white font-medium">{supplier.name}</td>
                                    <td className="p-4 text-brand-text-secondary">{supplier.contact}</td>
                                    <td className="p-4 text-brand-text-secondary">{supplier.region}</td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => openModal(supplier)} className="p-2 text-brand-text-secondary hover:text-brand-accent"><EditIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDelete(supplier.id)} className="p-2 text-brand-text-secondary hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedSupplier ? "Editar Fornecedor" : "Novo Fornecedor"}>
                <SupplierForm supplier={selectedSupplier} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
};

export default Suppliers;
