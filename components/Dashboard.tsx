import React, { useMemo } from 'react';
import * as RechartsModule from 'recharts';
import { DollarSign, Archive, AlertTriangle, ArrowRightLeft, ShoppingCart } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { formatCurrency, formatDate } from '../utils/helpers';
import { OrderStatus, TransactionType } from '../types';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

// Handle different module export patterns from CDN for recharts
const Recharts = (RechartsModule as any).default || RechartsModule;


const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <Card className="flex items-center p-4">
    <div className={`p-3 rounded-full me-4 ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </Card>
);

const Dashboard: React.FC = () => {
  const { items, orders, transactions, getItemById } = useAppContext();
  const { t } = useLocale();

  const totalStockValue = useMemo(() => items.reduce((acc, item) => acc + (item.balance * item.costPrice), 0), [items]);
  const totalItemsInStock = useMemo(() => items.reduce((acc, item) => acc + item.balance, 0), [items]);
  const pendingOrders = useMemo(() => orders.filter(o => o.status === OrderStatus.Processing || o.status === OrderStatus.Partial).length, [orders]);

  const weeklySalesData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d;
    }).reverse();

    return last7Days.map(date => {
        const dayStr = date.toLocaleDateString('en-US', { weekday: 'short' });
        const sales = orders
            .filter(o => {
                if (!(o.createdAt instanceof Date) || isNaN(o.createdAt.getTime())) {
                    return false;
                }
                return o.status === OrderStatus.Complete && o.createdAt.toDateString() === date.toDateString();
            })
            .reduce((total, order) => {
                const orderTotal = order.items.reduce((itemTotal, orderItem) => {
                    const item = getItemById(orderItem.itemId);
                    return itemTotal + (orderItem.quantityShipped * (item?.sellPrice || 0));
                }, 0);
                return total + orderTotal;
            }, 0);
        return { name: dayStr, sales };
    });
  }, [orders, getItemById]);

  const stockMovementsData = useMemo(() => {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyMovements: Map<string, { [key: string]: number }> = new Map();
    
    transactions.forEach(transaction => {
        if (!(transaction.date instanceof Date) || isNaN(transaction.date.getTime())) {
            return; // Skip transactions with invalid dates
        }
        const monthKey = `${monthNames[transaction.date.getMonth()]} ${transaction.date.getFullYear()}`;
        if (!monthlyMovements.has(monthKey)) {
            monthlyMovements.set(monthKey, { [t('dashboard.inbound')]: 0, [t('dashboard.outbound')]: 0 });
        }
        const current = monthlyMovements.get(monthKey)!;
        if (transaction.type === TransactionType.GIN) {
            current[t('dashboard.inbound')] += transaction.quantity;
        } else {
            current[t('dashboard.outbound')] += transaction.quantity;
        }
    });

    const sortedKeys = Array.from(monthlyMovements.keys()).sort((a, b) => {
        const [aMonth, aYear] = a.split(' ');
        const [bMonth, bYear] = b.split(' ');
        const dateA = new Date(`${aMonth} 1, ${aYear}`);
        const dateB = new Date(`${bMonth} 1, ${bYear}`);
        return dateA.getTime() - dateB.getTime();
    });

    return sortedKeys.slice(-6).map(key => ({
        name: key.split(' ')[0],
        ...monthlyMovements.get(key)!
    }));
  }, [transactions, t]);

  const recentActivities = [
    ...transactions.slice(0, 3).map(t => ({ type: 'transaction', data: t, date: t.date })),
    ...orders.slice(0, 2).map(o => ({ type: 'order', data: o, date: o.createdAt }))
  ]
  .filter(activity => activity.date instanceof Date && !isNaN(activity.date.getTime()))
  .sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <div>
      <PageHeader title={t('dashboard.title')} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard title={t('dashboard.totalStockValue')} value={formatCurrency(totalStockValue)} icon={<DollarSign className="text-white" />} color="bg-success" />
        <StatCard title={t('dashboard.itemsInStock')} value={totalItemsInStock.toLocaleString()} icon={<Archive className="text-white" />} color="bg-blue-500" />
        <StatCard title={t('dashboard.pendingOrders')} value={pendingOrders.toString()} icon={<AlertTriangle className="text-white" />} color="bg-warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        <Card className="lg:col-span-3">
          <h2 className="text-lg font-semibold mb-4">{t('dashboard.weeklySales')}</h2>
          {weeklySalesData.some(d => d.sales > 0) ? (
            <Recharts.ResponsiveContainer width="100%" height={300}>
              <Recharts.BarChart data={weeklySalesData}>
                <Recharts.CartesianGrid strokeDasharray="3 3" vertical={false} />
                <Recharts.XAxis dataKey="name" />
                <Recharts.YAxis />
                <Recharts.Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none' }}/>
                <Recharts.Legend />
                <Recharts.Bar dataKey="sales" fill="#00695C" />
              </Recharts.BarChart>
            </Recharts.ResponsiveContainer>
          ) : <div className="flex items-center justify-center h-[300px] text-gray-500">{t('dashboard.noSalesData')}</div>}
        </Card>
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">{t('dashboard.stockMovements')}</h2>
           {stockMovementsData.length > 0 ? (
            <Recharts.ResponsiveContainer width="100%" height={300}>
              <Recharts.LineChart data={stockMovementsData}>
                <Recharts.CartesianGrid strokeDasharray="3 3" />
                <Recharts.XAxis dataKey="name" />
                <Recharts.YAxis />
                <Recharts.Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none' }}/>
                <Recharts.Legend />
                <Recharts.Line type="monotone" dataKey={t('dashboard.inbound')} stroke="#10B981" />
                <Recharts.Line type="monotone" dataKey={t('dashboard.outbound')} stroke="#EF4444" />
              </Recharts.LineChart>
            </Recharts.ResponsiveContainer>
          ) : <div className="flex items-center justify-center h-[300px] text-gray-500">{t('dashboard.noStockMovements')}</div>}
        </Card>
      </div>
      
      <Card>
        <h2 className="text-lg font-semibold mb-4">{t('dashboard.recentActivities')}</h2>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {recentActivities.map((activity, index) => (
            <li key={index} className="py-3 flex items-center justify-between">
              <div className="flex items-center">
                <div className={`p-2 rounded-full me-4 ${activity.type === 'order' ? 'bg-blue-100 dark:bg-blue-900' : (activity.data.type === TransactionType.GIN ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900')}`}>
                  {activity.type === 'order' ? <ShoppingCart className="w-5 h-5 text-blue-500" /> : <ArrowRightLeft className={`w-5 h-5 ${activity.data.type === TransactionType.GIN ? 'text-green-500' : 'text-red-500'}`} />}
                </div>
                <div>
                  <p className="font-medium">
                    {activity.type === 'order' ? `${t('dashboard.newOrder')} #${activity.data.id}` : (activity.data.type === TransactionType.GIN ? t('dashboard.stockIn') : t('dashboard.stockOut'))}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {activity.type === 'order' ? `${t('dashboard.client')}: ${activity.data.clientName}` : `${t('dashboard.item')}: ${items.find(i => i.id === activity.data.itemId)?.name || t('dashboard.unknown')}`}
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{formatDate(activity.date)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default Dashboard;
