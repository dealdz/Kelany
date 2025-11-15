import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, User, Calendar, FileText, PackageCheck } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { formatDate } from '../utils/helpers';
import { OrderStatus } from '../types';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const statusColors: { [key in OrderStatus]: string } = {
  [OrderStatus.Complete]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  [OrderStatus.Processing]: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  [OrderStatus.Partial]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  [OrderStatus.Scheduled]: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  [OrderStatus.Cancelled]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const OrderDetails: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById, getItemById, shipOrderItem } = useAppContext();
  const { t, language } = useLocale();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return <div>{t('orders.notFound')}</div>;
  }

  const handleShipItem = (itemId: string) => {
      const orderItem = order.items.find(i => i.itemId === itemId);
      if (orderItem) {
        const qtyToShip = orderItem.quantityRequested - orderItem.quantityShipped;
        shipOrderItem(order.id, itemId, qtyToShip);
      }
  };
  
  const getStatusTranslation = (status: OrderStatus) => {
    return t(`orders.status.${status}`);
  }

  const isValidCreatedAt = order.createdAt instanceof Date && !isNaN(order.createdAt.getTime());
  const isValidScheduledDate = order.scheduledDate instanceof Date && !isNaN(order.scheduledDate.getTime());


  return (
    <div>
      <div className="mb-6">
        <Link to="/orders" className="flex items-center text-primary hover:underline">
          <ArrowIcon className="w-4 h-4 mx-2" />
          {t('orders.back')}
        </Link>
      </div>
      <PageHeader title={`${t('nav.orders')} #${order.id}`}>
         <span className={`px-4 py-2 text-lg font-semibold rounded-full ${statusColors[order.status]}`}>
            {getStatusTranslation(order.status)}
          </span>
      </PageHeader>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="flex items-start">
            <User className="w-8 h-8 me-4 text-primary" />
            <div>
                <h3 className="font-semibold">{t('orders.client')}</h3>
                <p>{order.clientName}</p>
                <p className="text-sm text-gray-500">{order.contact}</p>
            </div>
        </Card>
        <Card className="flex items-start">
            <Calendar className="w-8 h-8 me-4 text-primary" />
            <div>
                <h3 className="font-semibold">{t('orders.dateCreated')}</h3>
                <p>{isValidCreatedAt ? formatDate(order.createdAt) : t('dashboard.unknown')}</p>
                {order.scheduledDate && isValidScheduledDate && <p className="text-sm text-gray-500">{t('orders.scheduled')}: {formatDate(order.scheduledDate)}</p>}
            </div>
        </Card>
        <Card className="flex items-start">
            <FileText className="w-8 h-8 me-4 text-primary" />
            <div>
                <h3 className="font-semibold">{t('orders.notes')}</h3>
                <p className="text-sm text-gray-500">{order.notes || t('orders.noNotes')}</p>
            </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">{t('orders.itemsInOrder')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right">
            <thead className="border-b dark:border-gray-700">
              <tr>
                <th className="p-3">{t('orders.table.itemName')}</th>
                <th className="p-3">{t('orders.table.sku')}</th>
                <th className="p-3 text-center">{t('orders.table.requested')}</th>
                <th className="p-3 text-center">{t('orders.table.shipped')}</th>
                <th className="p-3 text-center">{t('orders.table.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map(item => {
                const fullItem = getItemById(item.itemId);
                const isShipped = item.quantityShipped >= item.quantityRequested;
                return (
                  <tr key={item.id} className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">
                    <td className="p-3 font-medium">{fullItem?.name || 'N/A'}</td>
                    <td className="p-3 text-gray-500 dark:text-gray-400">{fullItem?.sku || 'N/A'}</td>
                    <td className="p-3 text-center">{item.quantityRequested}</td>
                    <td className="p-3 text-center">{item.quantityShipped}</td>
                    <td className="p-3 text-center">
                      <button 
                        onClick={() => handleShipItem(item.itemId)}
                        disabled={isShipped}
                        className={`flex items-center justify-center w-full px-3 py-1 rounded-lg transition text-sm ${isShipped ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed' : 'bg-primary text-white hover:bg-primary-focus'}`}
                      >
                        <PackageCheck className="w-4 h-4 me-2" />
                        {isShipped ? t('orders.shipped') : t('orders.ship')}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default OrderDetails;