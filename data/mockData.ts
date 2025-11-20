
import { Client, User, Product, Supplier, UserRole } from '../types';

export const mockClients: Client[] = [
    { id: 1, name: 'Alexandre Lima', cpfCnpj: '123.456.789-00', lote: 'A-101', email: 'alexandre@email.com', phone: '(11) 98765-4321', address: 'Rua das Flores, 123', cep: '01234-567', commercialResponsible: 'Usuário A', companyType: 'CPF', employer: 'Tech Corp', jobTitle: 'Developer', observations: 'Cliente interessado em lote com vista para o lago.', status: 'Negotiation', paymentType: 'Parcelado', docsReady: true, registeredDate: '2025-11-15', value: 790000, productIds: [3] },
    { id: 2, name: 'Beatriz Costa', cpfCnpj: '987.654.321-11', lote: 'B-205', email: 'beatriz@email.com', phone: '(21) 91234-5678', address: 'Av. Copacabana, 456', cep: '22020-001', commercialResponsible: 'Maria Oliveira', companyType: 'CPF', employer: 'Design Studio', jobTitle: 'Designer', observations: 'Pagamento à vista confirmado.', status: 'Closed', paymentType: 'À Vista', docsReady: true, registeredDate: '2025-11-10', value: 400000, productIds: [2] },
    { id: 3, name: 'Carlos Souza', cpfCnpj: '11.222.333/0001-44', lote: 'C-050', email: 'carlos@company.com', phone: '(31) 95555-4444', address: 'Rua do Ouro, 789', cep: '30220-000', commercialResponsible: 'Usuário A', companyType: 'CNPJ', employer: 'Souza & Filhos', jobTitle: 'Diretor', observations: 'Prospecção inicial.', status: 'Prospect', paymentType: 'Parcelado', docsReady: false, registeredDate: '2025-11-20', value: 1200000, productIds: [1] },
    { id: 4, name: 'Daniela Ferreira', cpfCnpj: '456.123.789-22', lote: 'A-102', email: 'daniela@email.com', phone: '(41) 98888-7777', address: 'Alameda dos Anjos, 101', cep: '80050-000', commercialResponsible: 'Maria Oliveira', companyType: 'CPF', employer: 'Global Health', jobTitle: 'Médica', observations: 'Aguardando documentação.', status: 'Active', paymentType: 'Parcelado', docsReady: false, registeredDate: '2025-10-18', value: 850000, productIds: [3, 1] },
    { id: 5, name: 'Eduardo Martins', cpfCnpj: '111.222.333-44', lote: 'D-301', email: 'eduardo@email.com', phone: '(51) 99999-8888', address: 'Av. Ipiranga, 1000', cep: '90160-092', commercialResponsible: 'Usuário A', companyType: 'CPF', employer: 'Startup X', jobTitle: 'Engenheiro', observations: 'Cliente do mês anterior.', status: 'Closed', paymentType: 'À Vista', docsReady: true, registeredDate: '2025-10-05', value: 350000, productIds: [1] },
];

export const mockUsers: User[] = [
    { id: 1, name: 'Admin Geral', email: 'admin@knivet.com', role: UserRole.Admin, commission: 0, region: 'Nacional', status: 'Active' },
    { id: 2, name: 'Usuário A', email: 'usuario.a@knivet.com', role: UserRole.Commercial, commission: 2.5, region: 'São Paulo', status: 'Active' },
    { id: 3, name: 'Maria Oliveira', email: 'maria.oliveira@knivet.com', role: UserRole.Commercial, commission: 2.5, region: 'Rio de Janeiro', status: 'Active' },
    { id: 4, name: 'Pedro Santos', email: 'pedro.santos@knivet.com', role: UserRole.Commercial, commission: 2.2, region: 'Minas Gerais', status: 'Pending Approval' },
];

export const mockProducts: Product[] = [
    { id: 1, name: 'Lote Padrão', description: 'Lote de 360m² em condomínio fechado.', cost: 150000, price: 250000, margin: 100000, region: 'São Paulo' },
    { id: 2, name: 'Lote Premium', description: 'Lote de 500m² com vista para o lago.', cost: 250000, price: 400000, margin: 150000, region: 'Nacional' },
    { id: 3, name: 'Casa Térrea', description: 'Casa com 2 quartos, 1 suíte e área gourmet.', cost: 450000, price: 790000, margin: 340000, region: 'Rio de Janeiro' },
];

export const mockSuppliers: Supplier[] = [
    { id: 1, name: 'Construtora Alfa', contact: 'contato@alfa.com', cost: 0, deadline: 'N/A', region: 'São Paulo' },
    { id: 2, name: 'Terraplanagem Beta', contact: 'contato@beta.com', cost: 0, deadline: 'N/A', region: 'Nacional' },
    { id: 3, name: 'Materiais de Construção Gama', contact: 'contato@gama.com', cost: 0, deadline: 'N/A', region: 'Rio de Janeiro' },
];
