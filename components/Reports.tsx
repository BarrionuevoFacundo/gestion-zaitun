
import React, { useMemo } from 'react';
import { useZaitunState } from '../hooks/useZaitunStore';
import { exportToExcel, exportToPDF, formatCurrency } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Reports: React.FC = () => {
    const { sales, expenses, products } = useZaitunState();

    const summary = useMemo(() => {
        const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
        const totalExpenses = expenses.reduce((acc, expense) => acc + expense.amount, 0);
        const netProfit = totalRevenue - totalExpenses;
        return { totalRevenue, totalExpenses, netProfit };
    }, [sales, expenses]);

    const salesByProduct = useMemo(() => {
        const data: { [key: string]: number } = {};
        sales.forEach(s => {
            if (!data[s.productName]) data[s.productName] = 0;
            data[s.productName] += s.quantity;
        });
        return Object.entries(data).map(([name, quantity]) => ({ name, quantity }));
    }, [sales]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Reportes</h1>
                <div className="space-x-2">
                    <button onClick={() => exportToExcel(sales, expenses, products)} className="bg-olive-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-olive-green-700 transition-colors">
                        Exportar a Excel
                    </button>
                    <button onClick={() => exportToPDF(sales, expenses, products)} className="bg-gold-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-gold-700 transition-colors">
                        Exportar a PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold text-slate-600">Ingresos Totales</h3>
                    <p className="text-4xl font-bold text-olive-green-800 mt-2">{formatCurrency(summary.totalRevenue)}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold text-slate-600">Gastos Totales</h3>
                    <p className="text-4xl font-bold text-gold-800 mt-2">{formatCurrency(summary.totalExpenses)}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-lg font-semibold text-slate-600">Ganancia Neta Total</h3>
                    <p className={`text-4xl font-bold mt-2 ${summary.netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{formatCurrency(summary.netProfit)}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-slate-700">Ventas por Producto (Unidades)</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesByProduct} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="name" width={120} />
                        <Tooltip formatter={(value) => `${value} unidades`} />
                        <Legend />
                        <Bar dataKey="quantity" fill="#426a52" name="Unidades Vendidas" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Reports;
