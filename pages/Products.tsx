
import React, { useState } from 'react';
import { mockProducts } from '../data/mockData';
import { Product } from '../types';
import { EditIcon, TrashIcon, PlusIcon } from '../components/Icons';
import Modal from '../components/Modal';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const ProductForm: React.FC<{ 
    product?: Product | null; 
    onSave: (product: Product) => void; 
    onCancel: () => void 
}> = ({ product, onSave, onCancel }) => {
    const [formData, setFormData] = useState<Partial<Product>>(product || { region: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(formData.name && formData.price) {
            onSave(formData as Product);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="text-sm font-medium text-brand-text-secondary">Nome do Produto</label>
                <input name="name" value={formData.name || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
            </div>
            <div>
                <label className="text-sm font-medium text-brand-text-secondary">Descrição</label>
                <textarea name="description" value={formData.description || ''} onChange={handleChange} rows={2} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-sm font-medium text-brand-text-secondary">Custo</label>
                    <input name="cost" type="number" value={formData.cost || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div>
                    <label className="text-sm font-medium text-brand-text-secondary">Preço de Venda</label>
                    <input name="price" type="number" value={formData.price || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-sm font-medium text-brand-text-secondary">Margem</label>
                    <input name="margin" type="number" value={formData.margin || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div>
                    <label className="text-sm font-medium text-brand-text-secondary">Região</label>
                    <input name="region" value={formData.region || ''} onChange={handleChange} className="w-full p-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors">Cancelar</button>
                <button type="submit" className="px-6 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold transition-colors">Salvar</button>
            </div>
        </form>
    );
};

const Products: React.FC = () => {
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const handleSave = (product: Product) => {
        if (selectedProduct) {
            setProducts(products.map(p => p.id === product.id ? { ...product, id: p.id } : p));
        } else {
            setProducts([...products, { ...product, id: Math.max(...products.map(p => p.id), 0) + 1 }]);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if(confirm('Tem certeza que deseja excluir este produto?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const openModal = (product?: Product) => {
        setSelectedProduct(product || null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Produtos</h1>
                <p className="text-brand-text-secondary mt-1">Inclusão, alteração e exclusão de produtos e serviços.</p>
            </div>
             <div className="flex justify-end">
                <button onClick={() => openModal()} className="flex items-center justify-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold rounded-lg transition-colors">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Novo Produto
                </button>
            </div>
            <div className="bg-brand-secondary/50 border border-white/10 rounded-xl shadow-glass backdrop-blur-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-brand-secondary/50">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Nome</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Descrição</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Preço</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary">Região</th>
                                <th className="p-4 text-sm font-semibold text-brand-text-secondary text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id} className="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white font-medium">{product.name}</td>
                                    <td className="p-4 text-brand-text-secondary">{product.description}</td>
                                    <td className="p-4 text-white">{currencyFormatter.format(product.price)}</td>
                                    <td className="p-4 text-brand-text-secondary">{product.region}</td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => openModal(product)} className="p-2 text-brand-text-secondary hover:text-brand-accent"><EditIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDelete(product.id)} className="p-2 text-brand-text-secondary hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedProduct ? "Editar Produto" : "Novo Produto"}>
                <ProductForm product={selectedProduct} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
};

export default Products;
