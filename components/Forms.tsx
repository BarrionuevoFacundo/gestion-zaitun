
import React, { useState } from 'react';
import { useZaitunState, useZaitunDispatch } from '../hooks/useZaitunStore';
import { Product } from '../types';

interface FormProps {
    onClose: () => void;
}

export const SaleForm: React.FC<FormProps> = ({ onClose }) => {
    const { products } = useZaitunState();
    const dispatch = useZaitunDispatch();
    const [productId, setProductId] = useState<string>(products[0]?.id || '');
    const [quantity, setQuantity] = useState(1);
    const [unitPrice, setUnitPrice] = useState(0);

    const selectedProduct = products.find(p => p.id === productId);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct || quantity <= 0 || unitPrice <= 0 || quantity > selectedProduct.stock) {
            alert("Por favor, introduce datos válidos. La cantidad no puede exceder el stock disponible.");
            return;
        }

        dispatch({
            type: 'ADD_SALE',
            payload: {
                id: new Date().toISOString(),
                productId: selectedProduct.id,
                productName: selectedProduct.name,
                quantity,
                unitPrice,
                total: quantity * unitPrice,
                date: new Date().toISOString(),
            },
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700">Producto</label>
                <select value={productId} onChange={e => setProductId(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-olive-green-500 focus:ring-olive-green-500 sm:text-sm">
                    {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>)}
                </select>
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700">Cantidad</label>
                <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} min="1" max={selectedProduct?.stock} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-olive-green-500 focus:ring-olive-green-500 sm:text-sm" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Precio Unitario (€)</label>
                <input type="number" value={unitPrice} onChange={e => setUnitPrice(Number(e.target.value))} min="0.01" step="0.01" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-olive-green-500 focus:ring-olive-green-500 sm:text-sm" required />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="py-2 px-4 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-olive-green-600 hover:bg-olive-green-700">Añadir Venta</button>
            </div>
        </form>
    );
};

export const ExpenseForm: React.FC<FormProps> = ({ onClose }) => {
    const dispatch = useZaitunDispatch();
    const [category, setCategory] = useState('Materias Primas');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!description || amount <= 0) {
             alert("Por favor, introduce datos válidos.");
            return;
        }

        dispatch({
            type: 'ADD_EXPENSE',
            payload: {
                id: new Date().toISOString(),
                category,
                description,
                amount,
                date: new Date().toISOString(),
            },
        });
        onClose();
    };
    
    return (
         <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700">Categoría</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-gold-500 focus:ring-gold-500 sm:text-sm">
                    <option>Materias Primas</option>
                    <option>Envases</option>
                    <option>Transporte</option>
                    <option>Publicidad</option>
                    <option>Otro</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Descripción</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-gold-500 focus:ring-gold-500 sm:text-sm" required />
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700">Monto (€)</label>
                <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} min="0.01" step="0.01" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-gold-500 focus:ring-gold-500 sm:text-sm" required />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="py-2 px-4 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gold-600 hover:bg-gold-700">Añadir Gasto</button>
            </div>
        </form>
    );
};

export const ProductForm: React.FC<FormProps> = ({ onClose }) => {
    const dispatch = useZaitunDispatch();
    const [name, setName] = useState('');
    const [initialStock, setInitialStock] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || initialStock < 0) {
            alert("Por favor, introduce datos válidos.");
            return;
        }

        dispatch({
            type: 'ADD_PRODUCT',
            payload: {
                id: new Date().toISOString(),
                name,
                stock: initialStock,
            },
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700">Nombre del Producto</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-olive-green-500 focus:ring-olive-green-500 sm:text-sm" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Stock Inicial</label>
                <input type="number" value={initialStock} onChange={e => setInitialStock(Number(e.target.value))} min="0" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-olive-green-500 focus:ring-olive-green-500 sm:text-sm" required />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="py-2 px-4 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-olive-green-600 hover:bg-olive-green-700">Crear Producto</button>
            </div>
        </form>
    );
};

export const StockForm: React.FC<FormProps> = ({ onClose }) => {
    const { products } = useZaitunState();
    const dispatch = useZaitunDispatch();
    const [productId, setProductId] = useState<string>(products[0]?.id || '');
    const [quantity, setQuantity] = useState(0);
    const [action, setAction] = useState<'add' | 'remove'>('add');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!productId || quantity <= 0) {
            alert("Por favor, introduce datos válidos.");
            return;
        }

        const effectiveQuantity = action === 'add' ? quantity : -quantity;

        dispatch({
            type: 'UPDATE_STOCK',
            payload: { productId, quantity: effectiveQuantity },
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700">Producto</label>
                <select value={productId} onChange={e => setProductId(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm">
                    {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Acción</label>
                 <select value={action} onChange={e => setAction(e.target.value as 'add' | 'remove')} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm">
                    <option value="add">Añadir Stock (Entrada)</option>
                    <option value="remove">Quitar Stock (Salida Manual)</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Cantidad</label>
                <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} min="1" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm" required />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="py-2 px-4 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-600 hover:bg-slate-700">Actualizar</button>
            </div>
        </form>
    );
};
