
export enum UserRole {
    Admin = 'Admin',
    Commercial = 'Commercial',
}

export type Page = 'Dashboard' | 'Clientes' | 'Usuários' | 'Produtos' | 'Fornecedores' | 'Configuração' | 'Perfil';

export interface Client {
    id: number;
    name: string;
    cpfCnpj: string;
    lote: string;
    email: string;
    phone: string;
    address: string;
    cep: string;
    commercialResponsible: string;
    companyType: 'CPF' | 'CNPJ';
    employer: string;
    jobTitle: string;
    observations: string;
    status: 'Active' | 'Prospect' | 'Negotiation' | 'Closed' | 'Lost';
    paymentType: 'Parcelado' | 'À Vista';
    docsReady: boolean;
    registeredDate: string;
    value: number;
    productIds: number[];
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    commission: number;
    region: string;
    status: 'Active' | 'Pending Approval';
}

export interface Product {
    id: number;
    name: string;
    description: string;
    cost: number;
    price: number;
    margin: number;
    region: string;
}

export interface Supplier {
    id: number;
    name: string;
    contact: string;
    cost: number;
    deadline: string;
    region: string;
}
