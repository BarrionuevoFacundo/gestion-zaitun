// En el archivo Sales.tsx

import React, { useState } from 'react';
import { useZaitunState, useZaitunDispatch } from '../hooks/useZaitunStore'; // ✅ Importa useZaitunDispatch
import { formatCurrency, formatDate } from '../lib/utils';
import Modal from './Modal';
import { SaleForm } from './Forms';

const Sales: React.FC = () => {
    const { sales, products } = useZaitunState();
    const dispatch = useZaitunDispatch(); // ✅ Obtén la función de dispatch
    const [showModal, setShowModal] = useState(false);

    // ✅ Crea la función para manejar la eliminación
    const handleDeleteSale = (saleId: string) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta venta?')) {
            dispatch({ type: 'DELETE_SALE', payload: { id: saleId } });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Registro de Ventas</h1>
                <button onClick={() => setShowModal(true)} className="bg-olive-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-olive-green-700 transition-colors">
                    Añadir Venta
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-slate-200">
                            <tr>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Fecha</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Producto</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600 text-right">Cantidad</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600 text-right">Precio Unitario</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600 text-right">Total</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Acciones</th> {/* ✅ Añade esta columna */}
                            </tr>
                        </thead>
                        <tbody>
                            {sales.map((sale) => (
                                <tr key={sale.id} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="py-3 px-4 text-slate-500">{formatDate(sale.date)}</td>
                                    <td className="py-3 px-4 font-medium">{sale.productName}</td>
                                    <td className="py-3 px-4 text-right">{sale.quantity}</td>
                                    <td className="py-3 px-4 text-right">{formatCurrency(sale.unitPrice)}</td>
                                    <td className="py-3 px-4 font-bold text-right text-olive-green-700">{formatCurrency(sale.total)}</td>
                                    <td className="py-3 px-4 text-sm">
                                        {/* ✅ El botón de eliminar */}
                                        <button 
                                            onClick={() => handleDeleteSale(sale.id)}
                                            className="text-red-600 hover:text-red-800 font-medium"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {sales.length === 0 && <p className="text-center text-slate-500 py-8">No hay ventas registradas.</p>}
            </div>
            {showModal && (
                <Modal title="Añadir Venta" onClose={() => setShowModal(false)}>
                    <SaleForm onClose={() => setShowModal(false)} />
                </Modal>
            )}
        </div>
    );
};

export default Sales;
