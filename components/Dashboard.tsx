
import React, { useMemo, useState } from 'react';
import { useZaitunState } from '../hooks/useZaitunStore';
import { formatCurrency } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Modal from './Modal';
import { SaleForm, ExpenseForm, ProductForm, StockForm } from './Forms';
import { ModalType } from '../types';

const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 mr-2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const MinusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 mr-2"><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const PackageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 mr-2"><path d="M16.5 9.4a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"/><path d="M12 15.5V12.75"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M2 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M22 12h-2"/><path d="M12 22v-2.75"/><path d="m4.93 19.07 1.41-1.41"/><path d="m19.07 19.07-1.41-1.41"/></svg>;


const StatCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
    <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${color}`}>
        <h3 className="text-sm font-medium text-slate-500">{title}</h3>
        <p className="mt-2 text-3xl font-bold text-slate-800">{value}</p>
    </div>
);

const Dashboard: React.FC = () => {
    const { sales, expenses, products } = useZaitunState();
    const [activeModal, setActiveModal] = useState<ModalType>(null);

    const stats = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const monthlySales = sales.filter(s => {
            const saleDate = new Date(s.date);
            return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
        });

        const monthlyExpenses = expenses.filter(e => {
            const expenseDate = new Date(e.date);
            return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
        });

        const totalRevenue = monthlySales.reduce((acc, s) => acc + s.total, 0);
        const totalExpenses = monthlyExpenses.reduce((acc, e) => acc + e.amount, 0);
        const netProfit = totalRevenue - totalExpenses;
        const totalStock = products.reduce((acc, p) => acc + p.stock, 0);

        return { totalRevenue, totalExpenses, netProfit, totalStock };
    }, [sales, expenses, products]);

    const salesByMonth = useMemo(() => {
        const data: { [key: string]: { sales: number, profit: number } } = {};
        const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
        
        sales.forEach(s => {
            const date = new Date(s.date);
            const key = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
            if (!data[key]) data[key] = { sales: 0, profit: 0 };
            data[key].sales += s.total;
        });

        expenses.forEach(e => {
            const date = new Date(e.date);
            const key = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
            if (!data[key]) data[key] = { sales: 0, profit: 0 };
            data[key].profit -= e.amount;
        });

        Object.keys(data).forEach(key => {
            data[key].profit += data[key].sales;
        });

        return Object.entries(data).map(([name, values]) => ({ name, ...values })).slice(-6);
    }, [sales, expenses]);
    
    const profitData = [
        { name: 'Ingresos', value: stats.totalRevenue },
        { name: 'Gastos', value: stats.totalExpenses },
    ];
    const COLORS = ['#426a52', '#d9872a'];


    const renderModalContent = () => {
        switch (activeModal) {
            case 'sale':
                return <SaleForm onClose={() => setActiveModal(null)} />;
            case 'expense':
                return <ExpenseForm onClose={() => setActiveModal(null)} />;
            case 'stock':
                return <StockForm onClose={() => setActiveModal(null)} />;
            default:
                return null;
        }
    };


    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button onClick={() => setActiveModal('sale')} className="flex items-center justify-center text-lg font-bold p-6 bg-olive-green-600 text-white rounded-lg shadow-md hover:bg-olive-green-700 transition-colors duration-200">
                    <PlusIcon /> Cargar Venta
                </button>
                <button onClick={() => setActiveModal('expense')} className="flex items-center justify-center text-lg font-bold p-6 bg-gold-600 text-white rounded-lg shadow-md hover:bg-gold-700 transition-colors duration-200">
                    <MinusIcon /> Cargar Gasto
                </button>
                <button onClick={() => setActiveModal('stock')} className="flex items-center justify-center text-lg font-bold p-6 bg-slate-500 text-white rounded-lg shadow-md hover:bg-slate-600 transition-colors duration-200">
                    <PackageIcon /> Actualizar Stock
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Ingresos del Mes" value={formatCurrency(stats.totalRevenue)} color="border-olive-green-500" />
                <StatCard title="Gastos del Mes" value={formatCurrency(stats.totalExpenses)} color="border-gold-500" />
                <StatCard title="Ganancia Neta del Mes" value={formatCurrency(stats.netProfit)} color={stats.netProfit >= 0 ? 'border-emerald-500' : 'border-red-500'} />
                <StatCard title="Stock Total Disponible" value={`${stats.totalStock} unidades`} color="border-slate-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4">Evolución Mensual (Ventas y Ganancias)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={salesByMonth}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis tickFormatter={(value) => formatCurrency(value as number)} />
                            <Tooltip formatter={(value) => formatCurrency(value as number)} />
                            <Legend />
                            <Bar dataKey="sales" fill="#426a52" name="Ventas" />
                            <Bar dataKey="profit" fill="#749e83" name="Ganancia" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4">Ingresos vs. Gastos (Mes Actual)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={profitData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                {profitData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip formatter={(value) => formatCurrency(value as number)} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
            {activeModal && <Modal title={`Cargar ${activeModal}`} onClose={() => setActiveModal(null)}>{renderModalContent()}</Modal>}
        </div>
    );
};

export default Dashboard;
