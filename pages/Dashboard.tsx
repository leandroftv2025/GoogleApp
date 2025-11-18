import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import StatCard from '../components/StatCard';
import { mockClients } from '../data/mockData';
import { User, UserRole } from '../types';
import { DollarSignIcon, CheckCircleIcon, UsersIcon, ClockIcon, BoxIcon, BarChartIcon } from '../components/Icons';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const AdminDashboard: React.FC = () => {
    const totalSales = mockClients.reduce((sum, client) => sum + client.value, 0);
    const clientsWithDocs = mockClients.filter(client => client.docsReady).length;
    
    const chartData = [
      { name: 'Jan', VGV: 400000 }, { name: 'Fev', VGV: 300000 }, { name: 'Mar', VGV: 600000 },
      { name: 'Abr', VGV: 478000 }, { name: 'Mai', VGV: 589000 }, { name: 'Jun', VGV: 639000 },
      { name: 'Jul', VGV: 749000 },
    ];
    const performanceData = [ { name: 'João Silva', Vendas: 1200000 }, { name: 'Maria Oliveira', Vendas: 850000 }];
    const availabilityData = [{ name: 'Disponível', value: 400 }, { name: 'Vendido', value: 300 }];
    const COLORS = ['#6366F1', '#373A4F'];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Dashboard do Administrador</h1>
                <p className="text-brand-text-secondary mt-1">Visão geral completa do portfólio.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Valor Total de Venda" value={currencyFormatter.format(totalSales)} icon={<DollarSignIcon className="w-6 h-6"/>} change="+10% em relação ao mês anterior" changeType="increase" />
                <StatCard title="Comissão Paga (Mês)" value={currencyFormatter.format(totalSales * 0.015)} icon={<DollarSignIcon className="w-6 h-6"/>} change="" changeType="neutral" />
                <StatCard title="Docs. Prontas" value={clientsWithDocs.toString()} icon={<CheckCircleIcon className="w-6 h-6"/>} change="2 novos essa semana" changeType="neutral" />
                <StatCard title="Total de Clientes" value={mockClients.length.toString()} icon={<UsersIcon className="w-6 h-6"/>} change="+15% em relação ao mês anterior" changeType="increase" />
            </div>
            {/* Charts and recent clients table from original dashboard */}
        </div>
    );
};

const CommercialDashboard: React.FC = () => {
    const [countdown, setCountdown] = useState('');

    useEffect(() => {
        const calculateCountdown = () => {
            const now = new Date();
            const nextFriday = new Date();
            nextFriday.setDate(now.getDate() + (5 + 7 - now.getDay()) % 7);
            nextFriday.setHours(17, 0, 0, 0);

            const diff = nextFriday.getTime() - now.getTime();
            if (diff > 0) {
                const d = Math.floor(diff / (1000 * 60 * 60 * 24));
                const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
                const m = Math.floor((diff / 1000 / 60) % 60);
                const s = Math.floor((diff / 1000) % 60);
                setCountdown(`${d}d ${h}h ${m}m ${s}s`);
            } else {
                setCountdown('Lote Fechado');
            }
        };
        calculateCountdown();
        const timer = setInterval(calculateCountdown, 1000);
        return () => clearInterval(timer);
    }, []);
    
    const currentDate = new Date('2025-11-22'); // Fixed date for consistent mock data
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const clientsThisMonth = mockClients.filter(c => {
        const clientDate = new Date(c.registeredDate);
        return clientDate.getMonth() === currentMonth && clientDate.getFullYear() === currentYear;
    });

    const clientsLastMonth = mockClients.filter(c => {
        const clientDate = new Date(c.registeredDate);
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const yearOfLastMonth = lastMonth === 11 ? currentYear - 1 : currentYear;
        return clientDate.getMonth() === lastMonth && clientDate.getFullYear() === yearOfLastMonth;
    });

    const totalVendaMes = clientsThisMonth.reduce((sum, c) => sum + c.value, 0);
    const comissaoLiberada = clientsThisMonth.filter(c => c.docsReady).reduce((sum, c) => sum + c.value * 0.025, 0);
    const comissaoALiberar = clientsThisMonth.filter(c => !c.docsReady).reduce((sum, c) => sum + c.value * 0.025, 0);
    
    const chartData = [
        { name: 'Mês Anterior', 'Negócios Enviados': clientsLastMonth.length },
        { name: 'Mês Vigente', 'Negócios Enviados': clientsThisMonth.length },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Seu Dashboard</h1>
                <p className="text-brand-text-secondary mt-1">Sua performance de Vendas em Novembro de 2025.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <StatCard title="Valor Total de Venda" value={currencyFormatter.format(totalVendaMes)} icon={<DollarSignIcon className="w-6 h-6"/>} change="Mês vigente" changeType="neutral" />
                <StatCard title="Comissão Liberada" value={currencyFormatter.format(comissaoLiberada)} icon={<CheckCircleIcon className="w-6 h-6"/>} change="Pronta para pagamento" changeType="increase" />
                <StatCard title="Aguardando aprovação" value={currencyFormatter.format(comissaoALiberar)} icon={<ClockIcon className="w-6 h-6"/>} change="Aguardando docs" changeType="neutral" />
                <StatCard title="Lote Atual" value="2025-NOV-W4" icon={<BoxIcon className="w-6 h-6"/>} change="Próximo envio" changeType="neutral" />
                <StatCard title="Total de Clientes (Mês)" value={clientsThisMonth.length.toString()} icon={<UsersIcon className="w-6 h-6"/>} change="Novos clientes" changeType="neutral" />
                <StatCard title="Disponibilidade" value={countdown} icon={<ClockIcon className="w-6 h-6"/>} change="Para envio do lote" changeType="decrease" />
            </div>
             <div className="bg-brand-secondary/50 border border-white/10 rounded-xl p-6 shadow-glass backdrop-blur-lg">
                <h2 className="text-lg font-semibold text-white mb-4">Negócios Enviados</h2>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="name" stroke="#A0AEC0" />
                            <YAxis stroke="#A0AEC0" allowDecimals={false} />
                            <Tooltip cursor={{fill: 'rgba(99, 102, 241, 0.2)'}} contentStyle={{ backgroundColor: '#1A1D2D', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.5rem' }}/>
                            <Bar dataKey="Negócios Enviados" fill="#6366F1" barSize={60} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

interface DashboardProps {
    currentUser: User;
}

const Dashboard: React.FC<DashboardProps> = ({ currentUser }) => {
    return currentUser.role === UserRole.Admin ? <AdminDashboard /> : <CommercialDashboard />;
};

export default Dashboard;