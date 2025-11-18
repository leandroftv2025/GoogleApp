import React, { useState, useMemo } from 'react';
import { Client, User, UserRole } from '../types';
import { mockClients, mockProducts, mockUsers } from '../data/mockData';
import Modal from '../components/Modal';
import { PlusIcon, EditIcon, TrashIcon, SearchIcon } from '../components/Icons';

const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validateCPF = (cpf: string) => /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf);
const validateCNPJ = (cnpj: string) => /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(cnpj);
const validateCEP = (cep: string) => /^\d{5}-\d{3}$/.test(cep);

const ClientForm: React.FC<{ 
    client?: Client | null; 
    onSave: (client: Client) => void; 
    onCancel: () => void;
    currentUser: User;
}> = ({ client, onSave, onCancel, currentUser }) => {
    const [formData, setFormData] = useState<Partial<Client>>(
        client || { 
            companyType: 'CPF', 
            paymentType: 'Parcelado', 
            productId: mockProducts[0].id, 
            status: 'Prospect',
            commercialResponsible: currentUser.role === UserRole.Commercial ? currentUser.name : ''
        }
    );
    const [errors, setErrors] = useState<Record<string, string>>({});

    const commercialUsers = useMemo(() => mockUsers.filter(u => u.role === UserRole.Commercial), []);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };
    
    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = "Nome é obrigatório.";
        
        if (!formData.email || !validateEmail(formData.email)) {
            newErrors.email = "E-mail inválido.";
        }
        if (formData.cep && !validateCEP(formData.cep)) {
            newErrors.cep = "Formato de CEP inválido (Ex: 12345-678).";
        }
        if (formData.companyType === 'CPF' && (!formData.cpfCnpj || !validateCPF(formData.cpfCnpj))) {
            newErrors.cpfCnpj = "Formato de CPF inválido (Ex: 123.456.789-00).";
        }
        if (formData.companyType === 'CNPJ' && (!formData.cpfCnpj || !validateCNPJ(formData.cpfCnpj))) {
            newErrors.cpfCnpj = "Formato de CNPJ inválido (Ex: 11.222.333/0001-44).";
        }
        if (!formData.productId) {
            newErrors.productId = "Selecione um produto.";
        }
        if (!formData.commercialResponsible) {
            newErrors.commercialResponsible = "Selecione um responsável."
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onSave(formData as Client);
        }
    };
    
    const getInputClass = (fieldName: string) => 
        `w-full p-2 bg-white/5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent ${errors[fieldName] ? 'border-red-500' : 'border-white/20'}`;

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <input name="name" value={formData.name || ''} onChange={handleChange} placeholder="Nome Completo" className={getInputClass('name')} />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                    <input name="cpfCnpj" value={formData.cpfCnpj || ''} onChange={handleChange} placeholder={formData.companyType === 'CPF' ? 'CPF' : 'CNPJ'} className={getInputClass('cpfCnpj')} />
                    {errors.cpfCnpj && <p className="text-red-400 text-xs mt-1">{errors.cpfCnpj}</p>}
                </div>
                 <div>
                    <input name="email" value={formData.email || ''} onChange={handleChange} placeholder="E-mail" type="email" className={getInputClass('email')} />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <input name="phone" value={formData.phone || ''} onChange={handleChange} placeholder="Telefone" className={getInputClass('phone')} />
                <input name="address" value={formData.address || ''} onChange={handleChange} placeholder="Endereço" className={getInputClass('address')} />
                 <div>
                    <input name="cep" value={formData.cep || ''} onChange={handleChange} placeholder="CEP" className={getInputClass('cep')} />
                    {errors.cep && <p className="text-red-400 text-xs mt-1">{errors.cep}</p>}
                </div>
                
                {currentUser.role === UserRole.Admin ? (
                     <div>
                        <select name="commercialResponsible" value={formData.commercialResponsible || ''} onChange={handleChange} className={getInputClass('commercialResponsible')}>
                            <option value="">Selecione um Responsável</option>
                            {commercialUsers.map(user => <option key={user.id} value={user.name}>{user.name}</option>)}
                        </select>
                        {errors.commercialResponsible && <p className="text-red-400 text-xs mt-1">{errors.commercialResponsible}</p>}
                    </div>
                ) : (
                    <input name="commercialResponsible" value={formData.commercialResponsible || ''} readOnly placeholder="Comercial Responsável" className="w-full p-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none cursor-not-allowed" />
                )}

                <input name="lote" value={formData.lote || ''} onChange={handleChange} placeholder="Lote" className={getInputClass('lote')} />
                <select name="companyType" value={formData.companyType} onChange={handleChange} className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                    <option value="CPF">CPF</option>
                    <option value="CNPJ">CNPJ</option>
                </select>
                <select name="status" value={formData.status} onChange={handleChange} className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                    <option>Prospect</option><option>Active</option><option>Negotiation</option><option>Closed</option><option>Lost</option>
                </select>
                <div className="md:col-span-2">
                    <select name="productId" value={formData.productId || ''} onChange={handleChange} className={`w-full p-2 bg-brand-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent ${errors.productId ? 'border-red-500 border' : 'border border-white/20'}`}>
                        <option value="">Selecione um Produto</option>
                        {mockProducts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                     {errors.productId && <p className="text-red-400 text-xs mt-1">{errors.productId}</p>}
                </div>
                 <div className="md:col-span-2">
                    <label className="text-sm font-medium text-brand-text-secondary block mb-2">Anexar Arquivos (Ficha, Documento, Comprovante)</label>
                    <input type="file" multiple className="w-full text-sm text-brand-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-accent file:text-white hover:file:bg-brand-accent-hover"/>
                </div>
            </div>
            <textarea name="observations" value={formData.observations || ''} onChange={handleChange} placeholder="Observações" rows={3} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"></textarea>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors">Cancelar</button>
                <button type="submit" className="px-6 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold transition-colors">Salvar</button>
            </div>
        </form>
    );
};

interface ClientsProps {
    currentUser: User;
}

const Clients: React.FC<ClientsProps> = ({ currentUser }) => {
    const [clients, setClients] = useState<Client[]>(mockClients);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredClients = useMemo(() => {
        let visibleClients = clients;

        if (currentUser.role === UserRole.Commercial) {
            visibleClients = clients.filter(c => c.commercialResponsible === currentUser.name);
        }

        if (!searchQuery) {
            return visibleClients;
        }

        return visibleClients.filter(client => 
            client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.phone.includes(searchQuery)
        );
    }, [clients, searchQuery, currentUser]);


    const handleOpenModal = (client?: Client) => {
        setSelectedClient(client || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedClient(null);
    };

    const handleSaveClient = (client: Client) => {
        if (selectedClient && selectedClient.id) {
             const updatedClient = { ...client, id: selectedClient.id };
            setClients(clients.map(c => c.id === updatedClient.id ? updatedClient : c));
        } else {
            const newClient = { ...client, id: Math.max(...clients.map(c => c.id), 0) + 1 };
            setClients([...clients, newClient]);
        }
        handleCloseModal();
    };

    const handleDeleteClient = (id: number) => {
        if(window.confirm("Tem certeza que deseja deletar este cliente?")) {
            setClients(clients.filter(c => c.id !== id));
        }
    };
    
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Clientes</h1>
                <p className="text-brand-text-secondary mt-1">Gerencie o cadastro completo de clientes e prospects.</p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="relative w-full md:max-w-md">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                    <input 
                        type="text" 
                        placeholder="Buscar por nome, email ou telefone..." 
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-brand-secondary border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent text-white" />
                </div>
                <button onClick={() => handleOpenModal()} className="w-full md:w-auto flex items-center justify-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold rounded-lg transition-colors">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Novo Cliente
                </button>
            </div>

            <div className="bg-brand-secondary/50 border border-white/10 rounded-xl shadow-glass backdrop-blur-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-brand-secondary/50">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Nome</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Contato</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Responsável</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Status</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredClients.map(client => (
                                <tr key={client.id} className="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white font-medium">{client.name}</td>
                                    <td className="p-4 text-brand-text-secondary">{client.email}<br/>{client.phone}</td>
                                    <td className="p-4 text-brand-text-secondary">{client.commercialResponsible}</td>
                                    <td className="p-4"><span className="px-2 py-1 text-xs font-semibold bg-brand-accent/20 text-brand-accent rounded-full">{client.status}</span></td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleOpenModal(client)} className="p-2 text-brand-text-secondary hover:text-brand-accent"><EditIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDeleteClient(client.id)} className="p-2 text-brand-text-secondary hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={selectedClient ? "Editar Cliente" : "Novo Cliente"}>
                <ClientForm client={selectedClient} onSave={handleSaveClient} onCancel={handleCloseModal} currentUser={currentUser} />
            </Modal>
        </div>
    );
};

export default Clients;