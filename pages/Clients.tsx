
import React, { useState, useMemo } from 'react';
import { Client, User, UserRole } from '../types';
import { mockClients, mockProducts, mockUsers } from '../data/mockData';
import Modal from '../components/Modal';
import { PlusIcon, EditIcon, TrashIcon, SearchIcon, XIcon } from '../components/Icons';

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
            productIds: [], 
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
    
    const handleAddProduct = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const productId = parseInt(e.target.value);
        if (!productId) return;

        setFormData(prev => {
            const currentIds = prev.productIds || [];
            if (currentIds.includes(productId)) return prev;
            return { ...prev, productIds: [...currentIds, productId] };
        });
        
        // Reset selection visual hack if needed, or simply keep it. 
        // Since select value is bound to value="", it resets automatically below if we control it.
    };

    const handleRemoveProduct = (productId: number) => {
        setFormData(prev => ({
            ...prev,
            productIds: prev.productIds?.filter(id => id !== productId) || []
        }));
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
        if (!formData.productIds || formData.productIds.length === 0) {
            newErrors.productIds = "Selecione pelo menos um produto.";
        }
        if (!formData.commercialResponsible) {
            newErrors.commercialResponsible = "Selecione um responsável."
        }
        if (!formData.employer) newErrors.employer = "Empresa é obrigatória.";
        if (!formData.jobTitle) newErrors.jobTitle = "Cargo é obrigatório.";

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
            <div className="flex flex-col md:flex-row gap-4 mb-4">
                 <div className="w-full md:w-1/4">
                    <label className="text-xs text-brand-text-secondary uppercase font-bold block mb-1">Tipo</label>
                    <select name="companyType" value={formData.companyType} onChange={handleChange} className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                        <option value="CPF">CPF</option>
                        <option value="CNPJ">CNPJ</option>
                    </select>
                </div>
                 <div className="w-full md:w-1/4">
                    <label className="text-xs text-brand-text-secondary uppercase font-bold block mb-1">Status</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="w-full p-2 bg-brand-secondary border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent">
                        <option>Prospect</option><option>Active</option><option>Negotiation</option><option>Closed</option><option>Lost</option>
                    </select>
                </div>
                 <div className="w-full md:w-2/4">
                    <label className="text-xs text-brand-text-secondary uppercase font-bold block mb-1">Adicionar Produtos</label>
                    <select 
                        value="" 
                        onChange={handleAddProduct} 
                        className={`w-full p-2 bg-brand-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent ${errors.productIds ? 'border-red-500 border' : 'border border-white/20'}`}
                    >
                        <option value="">Selecione para adicionar...</option>
                        {mockProducts
                            .filter(p => !formData.productIds?.includes(p.id))
                            .map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                     {errors.productIds && <p className="text-red-400 text-xs mt-1">{errors.productIds}</p>}
                </div>
            </div>

            {/* Selected Products Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
                {formData.productIds?.map(id => {
                    const product = mockProducts.find(p => p.id === id);
                    return product ? (
                        <div key={id} className="flex items-center bg-brand-accent/20 border border-brand-accent/40 text-brand-text px-3 py-1 rounded-full text-sm">
                            {product.name}
                            <button type="button" onClick={() => handleRemoveProduct(id)} className="ml-2 text-brand-text-secondary hover:text-white">
                                <XIcon className="w-3 h-3" />
                            </button>
                        </div>
                    ) : null;
                })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="text-xs text-brand-text-secondary block mb-1">Nome Completo</label>
                    <input name="name" value={formData.name || ''} onChange={handleChange} placeholder="Ex: João Silva" className={getInputClass('name')} />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                    <label className="text-xs text-brand-text-secondary block mb-1">{formData.companyType}</label>
                    <input name="cpfCnpj" value={formData.cpfCnpj || ''} onChange={handleChange} placeholder={formData.companyType === 'CPF' ? '000.000.000-00' : '00.000.000/0000-00'} className={getInputClass('cpfCnpj')} />
                    {errors.cpfCnpj && <p className="text-red-400 text-xs mt-1">{errors.cpfCnpj}</p>}
                </div>
                 <div>
                    <label className="text-xs text-brand-text-secondary block mb-1">E-mail</label>
                    <input name="email" value={formData.email || ''} onChange={handleChange} placeholder="email@exemplo.com" type="email" className={getInputClass('email')} />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                     <label className="text-xs text-brand-text-secondary block mb-1">Telefone</label>
                    <input name="phone" value={formData.phone || ''} onChange={handleChange} placeholder="(00) 00000-0000" className={getInputClass('phone')} />
                </div>
                
                <div>
                     <label className="text-xs text-brand-text-secondary block mb-1">Empresa que trabalha</label>
                    <input name="employer" value={formData.employer || ''} onChange={handleChange} className={getInputClass('employer')} />
                    {errors.employer && <p className="text-red-400 text-xs mt-1">{errors.employer}</p>}
                </div>
                <div>
                     <label className="text-xs text-brand-text-secondary block mb-1">Cargo/Função</label>
                    <input name="jobTitle" value={formData.jobTitle || ''} onChange={handleChange} className={getInputClass('jobTitle')} />
                    {errors.jobTitle && <p className="text-red-400 text-xs mt-1">{errors.jobTitle}</p>}
                </div>

                <div>
                     <label className="text-xs text-brand-text-secondary block mb-1">Endereço</label>
                    <input name="address" value={formData.address || ''} onChange={handleChange} className={getInputClass('address')} />
                </div>
                 <div>
                    <label className="text-xs text-brand-text-secondary block mb-1">CEP</label>
                    <input name="cep" value={formData.cep || ''} onChange={handleChange} placeholder="00000-000" className={getInputClass('cep')} />
                    {errors.cep && <p className="text-red-400 text-xs mt-1">{errors.cep}</p>}
                </div>
                
                {currentUser.role === UserRole.Admin ? (
                     <div>
                        <label className="text-xs text-brand-text-secondary block mb-1">Responsável</label>
                        <select name="commercialResponsible" value={formData.commercialResponsible || ''} onChange={handleChange} className={getInputClass('commercialResponsible')}>
                            <option value="">Selecione um Responsável</option>
                            {commercialUsers.map(user => <option key={user.id} value={user.name}>{user.name}</option>)}
                        </select>
                        {errors.commercialResponsible && <p className="text-red-400 text-xs mt-1">{errors.commercialResponsible}</p>}
                    </div>
                ) : (
                     <div>
                        <label className="text-xs text-brand-text-secondary block mb-1">Responsável</label>
                        <input name="commercialResponsible" value={formData.commercialResponsible || ''} readOnly className="w-full p-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none cursor-not-allowed" />
                    </div>
                )}

                <div>
                    <label className="text-xs text-brand-text-secondary block mb-1">Lote</label>
                    <input name="lote" value={formData.lote || ''} onChange={handleChange} className={getInputClass('lote')} />
                </div>
            
                 <div className="md:col-span-2">
                    <label className="text-sm font-medium text-brand-text-secondary block mb-2">Anexar Arquivos (Ficha associativa, Documento CNH/RG, Comprovante de pagamento)</label>
                    <div className="border-2 border-dashed border-white/20 rounded-lg p-4 text-center hover:bg-white/5 transition-colors cursor-pointer relative">
                        <input type="file" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/>
                        <p className="text-brand-text-secondary text-sm">Arraste arquivos ou clique para selecionar</p>
                    </div>
                </div>
            </div>
            <div>
                <label className="text-xs text-brand-text-secondary block mb-1">Observações</label>
                <textarea name="observations" value={formData.observations || ''} onChange={handleChange} rows={3} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"></textarea>
            </div>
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
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Produtos</th>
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
                                    <td className="p-4 text-brand-text-secondary">
                                        {client.productIds && client.productIds.length > 0 ? (
                                            <div className="flex flex-wrap gap-1">
                                                {client.productIds.slice(0, 2).map(id => {
                                                    const p = mockProducts.find(prod => prod.id === id);
                                                    return p ? <span key={id} className="text-xs bg-white/10 px-2 py-1 rounded">{p.name}</span> : null;
                                                })}
                                                {client.productIds.length > 2 && <span className="text-xs bg-white/10 px-2 py-1 rounded">+{client.productIds.length - 2}</span>}
                                            </div>
                                        ) : <span className="text-xs opacity-50">Nenhum</span>}
                                    </td>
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
