
import { Warehouse, Item, Order, OrderStatus, OrderItem, StockTransaction, TransactionType } from '../types';

export const warehouses: Warehouse[] = [
  { id: 'wh1', name: 'Main Warehouse', location: 'New York, USA', description: 'Primary distribution center.' },
  { id: 'wh2', name: 'West Coast Hub', location: 'Los Angeles, USA', description: 'Serving the pacific region.' },
];

export const items: Item[] = [
  { id: 'item1', warehouseId: 'wh1', name: 'Laptop Pro 15"', sku: 'LP15-2023', unit: 'pcs', balance: 50, minThreshold: 10, costPrice: 900, sellPrice: 1299, category: 'Electronics' },
  { id: 'item2', warehouseId: 'wh1', name: 'Wireless Mouse', sku: 'WM-BLK-01', unit: 'pcs', balance: 200, minThreshold: 50, costPrice: 15, sellPrice: 29.99, category: 'Accessories' },
  { id: 'item3', warehouseId: 'wh2', name: 'Mechanical Keyboard', sku: 'MK-RGB-02', unit: 'pcs', balance: 75, minThreshold: 20, costPrice: 60, sellPrice: 99.99, category: 'Accessories' },
  { id: 'item4', warehouseId: 'wh2', name: '4K Monitor 27"', sku: '4KM27-2023', unit: 'pcs', balance: 30, minThreshold: 5, costPrice: 250, sellPrice: 399, category: 'Electronics' },
  { id: 'item5', warehouseId: 'wh1', name: 'USB-C Hub', sku: 'UCH-8P-01', unit: 'pcs', balance: 150, minThreshold: 30, costPrice: 25, sellPrice: 49.99, category: 'Accessories' },
];

const orderItems1: OrderItem[] = [
    { id: 'oi1', itemId: 'item1', quantityRequested: 2, quantityShipped: 2 },
    { id: 'oi2', itemId: 'item2', quantityRequested: 5, quantityShipped: 5 },
];

const orderItems2: OrderItem[] = [
    { id: 'oi3', itemId: 'item3', quantityRequested: 10, quantityShipped: 5 },
    { id: 'oi4', itemId: 'item4', quantityRequested: 3, quantityShipped: 3 },
];

const orderItems3: OrderItem[] = [
    { id: 'oi5', itemId: 'item1', quantityRequested: 5, quantityShipped: 0 },
];


export const orders: Order[] = [
  { id: 'ord1', clientName: 'Tech Solutions Inc.', contact: 'john@techsolutions.com', status: OrderStatus.Complete, createdAt: new Date(2023, 10, 15), items: orderItems1, notes: 'Urgent delivery.' },
  { id: 'ord2', clientName: 'Innovate Corp', contact: 'jane@innovate.com', status: OrderStatus.Partial, createdAt: new Date(2023, 10, 20), items: orderItems2, notes: '' },
  { id: 'ord3', clientName: 'Global Media', contact: 'sam@globalmedia.net', status: OrderStatus.Processing, createdAt: new Date(), items: orderItems3, notes: 'Handle with care.' },
];

export const transactions: StockTransaction[] = [
  { id: 'trn1', itemId: 'item1', warehouseId: 'wh1', quantity: 100, type: TransactionType.GIN, date: new Date(2023, 9, 1) },
  { id: 'trn2', itemId: 'item2', warehouseId: 'wh1', quantity: 300, type: TransactionType.GIN, date: new Date(2023, 9, 2) },
  { id: 'trn3', itemId: 'item1', orderId: 'ord1', warehouseId: 'wh1', quantity: 2, type: TransactionType.GOUT, date: new Date(2023, 10, 15) },
  { id: 'trn4', itemId: 'item3', warehouseId: 'wh2', quantity: 100, type: TransactionType.GIN, date: new Date(2023, 9, 5) },
  { id: 'trn5', itemId: 'item3', orderId: 'ord2', warehouseId: 'wh2', quantity: 5, type: TransactionType.GOUT, date: new Date(2023, 10, 21) },
];
