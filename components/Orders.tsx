import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { formatDate } from '../utils/helpers';
import { Order, OrderStatus } from '../types';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const statusColors: { [key in OrderStatus]: string } = {
  [OrderStatus.Complete]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  [OrderStatus.Processing]: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  [OrderStatus.Partial]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  [OrderStatus.Scheduled]: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  [OrderStatus.Cancelled]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const OrderRow: React.FC<{ order: Order }> = ({ order }) => {
  const { t } = useLocale();

  const getStatusTranslation = (status: OrderStatus) => {
    return t(`orders.status.${status}`);
  }

  const isValidDate = order.createdAt instanceof Date && !isNaN(order.createdAt.getTime());

  return (
    <Link to={`/orders/${order.id}`}>
      <Card className="mb-4 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
          <div>
            <p className="font-bold text-primary">#{order.id}</p>
          </div>
          <div>
            <p className="font-medium">{order.clientName}</p>
          </div>
          <div className="text-gray-500 dark:text-gray-400">
            <p>{isValidDate ? formatDate(order.createdAt) : t('dashboard.unknown')}</p>
          </div>
          <div className="flex justify-end">
            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${statusColors[order.status]}`}>
              {getStatusTranslation(order.status)}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};


const Orders: React.FC = () => {
  const { orders } = useAppContext();
  const { t } = useLocale();

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = a.createdAt instanceof Date ? a.createdAt.getTime() : 0;
    const dateB = b.createdAt instanceof Date ? b.createdAt.getTime() : 0;
    return dateB - dateA;
  });

  return (
    <div>
      <PageHeader title={t('orders.title')}>
        <Link to="/orders/new" className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-focus transition">
          <Plus className="w-5 h-5 me-2" />
          {t('pageHeader.createOrder')}
        </Link>
      </PageHeader>

      <div className="space-y-1">
        {sortedOrders.map(order => (
          <OrderRow key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default Orders;