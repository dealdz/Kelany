
export interface Warehouse {
  id: string;
  name: string;
  location: string;
  description: string;
}

export interface Item {
  id: string;
  warehouseId: string;
  name: string;
  sku: string;
  unit: 'pcs' | 'kg' | 'ltr' | 'box';
  balance: number;
  minThreshold: number;
  costPrice: number;
  sellPrice: number;
  category: string;
}

export enum OrderStatus {
  Complete = 'Complete',
  Processing = 'Processing',
  Partial = 'Partial',
  Scheduled = 'Scheduled',
  Cancelled = 'Cancelled'
}

export interface OrderItem {
  id: string;
  itemId: string;
  quantityRequested: number;
  quantityShipped: number;
}

export interface Order {
  id: string;
  clientName: string;
  contact: string;
  status: OrderStatus;
  createdAt: Date;
  scheduledDate?: Date;
  notes: string;
  items: OrderItem[];
}

export enum TransactionType {
  GIN = 'gin', // Goods In
  GOUT = 'gout' // Goods Out
}

export interface StockTransaction {
  id: string;
  itemId: string;
  warehouseId: string;
  orderId?: string;
  quantity: number;
  type: TransactionType;
  date: Date;
}
