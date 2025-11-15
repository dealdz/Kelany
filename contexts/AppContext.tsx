import React, { createContext, useState, useEffect, useCallback, ReactNode, useMemo } from 'react';
import { Warehouse, Item, Order, OrderStatus, StockTransaction, TransactionType } from '../types';
import * as mockData from '../services/mockDataService';

type Theme = 'light' | 'dark';

// Helper to get a deep copy of the initial data, ensuring state is isolated.
const getInitialData = () => ({
  warehouses: mockData.warehouses.map(wh => ({ ...wh })),
  items: mockData.items.map(item => ({ ...item })),
  orders: mockData.orders.map(order => ({
    ...order,
    createdAt: new Date(order.createdAt.getTime()),
    scheduledDate: order.scheduledDate ? new Date(order.scheduledDate.getTime()) : undefined,
    items: order.items.map(item => ({ ...item }))
  })),
  transactions: mockData.transactions.map(t => ({
    ...t,
    date: new Date(t.date.getTime())
  }))
});

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  warehouses: Warehouse[];
  items: Item[];
  orders: Order[];
  transactions: StockTransaction[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  shipOrderItem: (orderId: string, itemId: string, quantity: number) => void;
  getItemById: (id: string) => Item | undefined;
  getWarehouseById: (id: string) => Warehouse | undefined;
  getOrderById: (id: string) => Order | undefined;
  addWarehouse: (warehouse: Omit<Warehouse, 'id'>) => void;
  addItem: (item: Omit<Item, 'id'>) => void;
  addTransaction: (transaction: Omit<StockTransaction, 'id' | 'date'>) => void;
  clearAllData: () => void;
  resetData: () => void;
  restoreData: (data: any) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('theme') as Theme) || 'light'
  );
  
  const [warehouses, setWarehouses] = useState<Warehouse[]>(() => getInitialData().warehouses);
  const [items, setItems] = useState<Item[]>(() => getInitialData().items);
  const [orders, setOrders] = useState<Order[]>(() => getInitialData().orders);
  const [transactions, setTransactions] = useState<StockTransaction[]>(() => getInitialData().transactions);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const getItemById = useCallback((id: string) => items.find(item => item.id === id), [items]);
  const getWarehouseById = useCallback((id: string) => warehouses.find(wh => wh.id === id), [warehouses]);
  const getOrderById = useCallback((id: string) => orders.find(o => o.id === id), [orders]);

  const addOrder = useCallback((orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ord${Date.now()}`,
      createdAt: new Date(),
      status: OrderStatus.Processing,
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
  }, []);
  
  const shipOrderItem = useCallback((orderId: string, itemId: string, quantity: number) => {
      setOrders(prevOrders => {
          const newOrders = prevOrders.map(order => {
              if (order.id === orderId) {
                  const newItems = order.items.map(item => {
                      if (item.itemId === itemId) {
                          return { ...item, quantityShipped: item.quantityShipped + quantity };
                      }
                      return item;
                  });
                  
                  const allShipped = newItems.every(item => item.quantityShipped >= item.quantityRequested);
                  const anyShipped = newItems.some(item => item.quantityShipped > 0);
                  
                  let newStatus = order.status;
                  if (allShipped) {
                      newStatus = OrderStatus.Complete;
                  } else if (anyShipped) {
                      newStatus = OrderStatus.Partial;
                  }

                  return { ...order, items: newItems, status: newStatus };
              }
              return order;
          });
          return newOrders;
      });

      const itemToUpdate = getItemById(itemId);
      if (itemToUpdate) {
        setItems(prevItems => prevItems.map(i => i.id === itemId ? {...i, balance: i.balance - quantity} : i));

        const newTransaction: StockTransaction = {
            id: `trn${Date.now()}`,
            itemId,
            warehouseId: itemToUpdate.warehouseId,
            orderId,
            quantity,
            type: TransactionType.GOUT,
            date: new Date(),
        };
        setTransactions(prev => [newTransaction, ...prev]);
      }
  }, [getItemById]);

  const addWarehouse = useCallback((warehouseData: Omit<Warehouse, 'id'>) => {
    const newWarehouse: Warehouse = {
      ...warehouseData,
      id: `wh${Date.now()}`,
    };
    setWarehouses(prev => [newWarehouse, ...prev]);
  }, []);

  const addItem = useCallback((itemData: Omit<Item, 'id'>) => {
    const newItem: Item = {
      ...itemData,
      id: `item${Date.now()}`,
    };
    setItems(prev => [newItem, ...prev]);

    if (newItem.balance > 0) {
        const newTransaction: StockTransaction = {
            id: `trn${Date.now()}`,
            itemId: newItem.id,
            warehouseId: newItem.warehouseId,
            quantity: newItem.balance,
            type: TransactionType.GIN,
            date: new Date(),
        };
        setTransactions(prev => [newTransaction, ...prev]);
    }
  }, []);
  
  const addTransaction = useCallback((transactionData: Omit<StockTransaction, 'id' | 'date'>) => {
      const newTransaction: StockTransaction = {
        ...transactionData,
        id: `trn${Date.now()}`,
        date: new Date(),
      };

      setTransactions(prev => [newTransaction, ...prev]);
      
      const quantityChange = newTransaction.type === TransactionType.GIN ? newTransaction.quantity : -newTransaction.quantity;

      setItems(prevItems => prevItems.map(i => 
        i.id === newTransaction.itemId 
        ? {...i, balance: i.balance + quantityChange} 
        : i
      ));
  }, []);

  const clearAllData = useCallback(() => {
      setWarehouses([]);
      setItems([]);
      setOrders([]);
      setTransactions([]);
  }, []);

  const resetData = useCallback(() => {
    const freshData = getInitialData();
    setWarehouses(freshData.warehouses);
    setItems(freshData.items);
    setOrders(freshData.orders);
    setTransactions(freshData.transactions);
  }, []);

  const restoreData = useCallback((data: any) => {
    if (data && data.warehouses && data.items && data.orders && data.transactions) {
      setWarehouses(data.warehouses);
      setItems(data.items);
      const parsedOrders = data.orders.map((o: Order) => ({
        ...o,
        createdAt: new Date(o.createdAt),
        scheduledDate: o.scheduledDate ? new Date(o.scheduledDate) : undefined,
      }));
      setOrders(parsedOrders);
      const parsedTransactions = data.transactions.map((t: StockTransaction) => ({
        ...t,
        date: new Date(t.date),
      }));
      setTransactions(parsedTransactions);
    } else {
      console.error("Invalid backup file format.");
      alert("Could not restore data. The backup file is invalid or corrupted.");
    }
  }, []);


  const value = useMemo(() => ({
    theme,
    setTheme,
    warehouses,
    items,
    orders,
    transactions,
    addOrder,
    shipOrderItem,
    getItemById,
    getWarehouseById,
    getOrderById,
    addWarehouse,
    addItem,
    addTransaction,
    clearAllData,
    resetData,
    restoreData
  }), [
    theme,
    setTheme,
    warehouses,
    items,
    orders,
    transactions,
    addOrder,
    shipOrderItem,
    getItemById,
    getWarehouseById,
    getOrderById,
    addWarehouse,
    addItem,
    addTransaction,
    clearAllData,
    resetData,
    restoreData
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};