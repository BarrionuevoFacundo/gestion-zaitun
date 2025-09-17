
import React, { createContext, useReducer, useContext, useEffect, ReactNode, Dispatch } from 'react';
import { AppState, Action, Product, Sale, Expense } from '../types';

const initialState: AppState = {
  products: [
    { id: '1', name: 'Botella 500cc', stock: 50 },
    { id: '2', name: 'Botella 2L', stock: 30 },
  ],
  sales: [],
  expenses: [],
};

const ZaitunStateContext = createContext<AppState>(initialState);
const ZaitunDispatchContext = createContext<Dispatch<Action>>(() => null);

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_STOCK':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.productId
            ? { ...p, stock: p.stock + action.payload.quantity }
            : p
        ),
      };
    case 'ADD_SALE': {
      const sale = action.payload;
      const newProducts = state.products.map(p => 
        p.id === sale.productId ? {...p, stock: p.stock - sale.quantity} : p
      );
      return { ...state, sales: [sale, ...state.sales], products: newProducts };
    }
    case 'ADD_EXPENSE':
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'SET_STATE':
        return action.payload;
    // ✅ Añade este nuevo "case"
    case 'DELETE_SALE':
      return {
        ...state,
        sales: state.sales.filter(sale => sale.id !== action.payload.id),
      };
    default:
      return state;
  }
};

export const StateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState, (initial) => {
    try {
      const localData = localStorage.getItem('zaitunData');
      return localData ? JSON.parse(localData) : initial;
    } catch (error) {
      console.error("Could not parse localStorage data", error);
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem('zaitunData', JSON.stringify(state));
  }, [state]);
  
  return (
    <ZaitunStateContext.Provider value={state}>
      <ZaitunDispatchContext.Provider value={dispatch}>
        {children}
      </ZaitunDispatchContext.Provider>
    </ZaitunStateContext.Provider>
  );
};

export const useZaitunState = () => useContext(ZaitunStateContext);
export const useZaitunDispatch = () => useContext(ZaitunDispatchContext);
