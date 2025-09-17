
export interface Product {
  id: string;
  name: string;
  stock: number;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  date: string;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
}

export interface AppState {
  products: Product[];
  sales: Sale[];
  expenses: Expense[];
}

export type Action =
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_STOCK'; payload: { productId: string; quantity: number } }
  | { type: 'ADD_SALE'; payload: Sale }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'SET_STATE'; payload: AppState }
  | { type: 'DELETE_SALE'; payload: { id: string } }; //

 export type ModalType = 'sale' | 'expense' | 'product' | 'stock' | null;
