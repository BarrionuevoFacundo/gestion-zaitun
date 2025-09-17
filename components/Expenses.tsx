
import React, { useState } from 'react';
import { useZaitunState } from '../hooks/useZaitunStore';
import { formatCurrency, formatDate } from '../lib/utils';
import Modal from './Modal';
import { ExpenseForm } from './Forms';

const Expenses: React.FC = () => {
    const { expenses } = useZaitunState();
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Registro de Gastos</h1>
                <button onClick={() => setShowModal(true)} className="bg-gold-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-gold-700 transition-colors">
                    Añadir Gasto
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-slate-200">
                            <tr>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Fecha</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Categoría</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Descripción</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600 text-right">Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.map((expense) => (
                                <tr key={expense.id} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="py-3 px-4 text-slate-500">{formatDate(expense.date)}</td>
                                    <td className="py-3 px-4">{expense.category}</td>
                                    <td className="py-3 px-4 font-medium">{expense.description}</td>
                                    <td className="py-3 px-4 font-bold text-right text-gold-700">{formatCurrency(expense.amount)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {expenses.length === 0 && <p className="text-center text-slate-500 py-8">No hay gastos registrados.</p>}
            </div>
            {showModal && (
                <Modal title="Añadir Gasto" onClose={() => setShowModal(false)}>
                    <ExpenseForm onClose={() => setShowModal(false)} />
                </Modal>
            )}
        </div>
    );
};

export default Expenses;
