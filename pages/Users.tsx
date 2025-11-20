
import React, { useState } from 'react';
import { mockUsers } from '../data/mockData';
import { UserRole, User } from '../types';
import { EditIcon, TrashIcon, CheckCircleIcon, PlusIcon } from '../components/Icons';
import Modal from '../components/Modal';

const UserForm: React.FC<{ 
    user?: User | null; 
    onSave: (user: User) => void; 
    onCancel: () => void 
}> = ({ user, onSave, onCancel }) => {
    const [formData, setFormData] = useState<Partial<User>>(
        user || { role: UserRole.Commercial, status: 'Active', region: '', commission: 0 }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(formData.name && formData.email) {
            onSave(formData as User);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="text-sm font-medium text-brand-text-secondary">Nome</label>
                <input name="name" value={formData.name || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
            </div>
            <div>
                 <label className="text-sm font-medium text-brand-text-secondary">Email</label>
                <input name="email" type="email" value={formData.email || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                     <label className="text-sm font-medium text-brand-text-secondary">Função</label>
                    <select name="role" value={formData.role} onChange={handleChange} className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                        <option value={UserRole.Admin}>Admin</option>
                        <option value={UserRole.Commercial}>Commercial</option>
                    </select>
                </div>
                <div>
                     <label className="text-sm font-medium text-brand-text-secondary">Status</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                        <option value="Active">Active</option>
                        <option value="Pending Approval">Pending Approval</option>
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                     <label className="text-sm font-medium text-brand-text-secondary">Região</label>
                    <input name="region" value={formData.region || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div>
                     <label className="text-sm font-medium text-brand-text-secondary">Comissão (%)</label>
                    <input name="commission" type="number" step="0.1" value={formData.commission || 0} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
            </div>
             <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors">Cancelar</button>
                <button type="submit" className="px-6 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold transition-colors">Salvar</button>
            </div>
        </form>
    );
};

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>(mockUsers);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const handleSave = (user: User) => {
        if (selectedUser) {
            setUsers(users.map(u => u.id === user.id ? { ...user, id: u.id } : u));
        } else {
            setUsers([...users, { ...user, id: Math.max(...users.map(u => u.id), 0) + 1 }]);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if(confirm('Tem certeza que deseja deletar este usuário?')) {
            setUsers(users.filter(u => u.id !== id));
        }
    };

    const handleApprove = (id: number) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: 'Active' } : u));
    };

    const openModal = (user?: User) => {
        setSelectedUser(user || null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Usuários</h1>
                <p className="text-brand-text-secondary mt-1">Gestão de usuários e suas permissões.</p>
            </div>
             <div className="flex justify-end">
                <button onClick={() => openModal()} className="flex items-center justify-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold rounded-lg transition-colors">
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
                            {users.map(user => (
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
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        {user.status === 'Pending Approval' && (
                                            <button onClick={() => handleApprove(user.id)} className="p-2 text-brand-text-secondary hover:text-green-500" title="Aprovar"><CheckCircleIcon className="w-5 h-5"/></button>
                                        )}
                                        <button onClick={() => openModal(user)} className="p-2 text-brand-text-secondary hover:text-brand-accent" title="Editar"><EditIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDelete(user.id)} className="p-2 text-brand-text-secondary hover:text-red-500" title="Excluir"><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedUser ? "Editar Usuário" : "Novo Usuário"}>
                <UserForm user={selectedUser} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
};

export default Users;
