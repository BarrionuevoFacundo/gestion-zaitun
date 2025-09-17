
import React, { useState } from 'react';
import { useZaitunState } from '../hooks/useZaitunStore';
import Modal from './Modal';
import { ProductForm, StockForm } from './Forms';
import { ModalType } from '../types';

const Stock: React.FC = () => {
    const { products } = useZaitunState();
    const [activeModal, setActiveModal] = useState<ModalType>(null);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Gestión de Stock</h1>
                <div className="space-x-2">
                    <button onClick={() => setActiveModal('product')} className="bg-olive-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-olive-green-700 transition-colors">
                        Nuevo Producto
                    </button>
                    <button onClick={() => setActiveModal('stock')} className="bg-gold-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-gold-700 transition-colors">
                        Actualizar Stock
                    </button>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-slate-200">
                            <tr>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">ID Producto</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Nombre</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600 text-right">Stock Disponible</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="py-3 px-4 text-slate-500">{product.id}</td>
                                    <td className="py-3 px-4 font-medium">{product.name}</td>
                                    <td className="py-3 px-4 font-bold text-right">{product.stock}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {products.length === 0 && <p className="text-center text-slate-500 py-8">No hay productos. ¡Añade uno para empezar!</p>}
            </div>
            {activeModal && (
                <Modal title={activeModal === 'product' ? 'Añadir Producto' : 'Actualizar Stock'} onClose={() => setActiveModal(null)}>
                    {activeModal === 'product' && <ProductForm onClose={() => setActiveModal(null)} />}
                    {activeModal === 'stock' && <StockForm onClose={() => setActiveModal(null)} />}
                </Modal>
            )}
        </div>
    );
};

export default Stock;
