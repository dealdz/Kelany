import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, ArrowLeft, ArrowRight } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { formatCurrency } from '../utils/helpers';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const WarehouseDetails: React.FC = () => {
  const { warehouseId } = useParams<{ warehouseId: string }>();
  const { getWarehouseById, items } = useAppContext();
  const { t, language } = useLocale();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;


  const warehouse = warehouseId ? getWarehouseById(warehouseId) : undefined;
  const warehouseItems = items.filter(item => item.warehouseId === warehouseId);

  if (!warehouse) {
    return <div>{t('warehouses.notFound')}</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <Link to="/warehouses" className="flex items-center text-primary hover:underline">
          <ArrowIcon className="w-4 h-4 mx-2" />
          {t('warehouses.back')}
        </Link>
      </div>
      <PageHeader title={warehouse.name}>
        <Link to={`/warehouses/${warehouse.id}/items/new`} className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-focus transition">
          <Plus className="w-5 h-5 me-2" />
          {t('pageHeader.addItem')}
        </Link>
      </PageHeader>
      
      <Card className="mb-6">
          <p className="text-lg text-gray-600 dark:text-gray-300">{warehouse.location}</p>
          <p className="mt-2 text-gray-500 dark:text-gray-400">{warehouse.description}</p>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">{t('warehouses.itemsInWarehouse')} {warehouse.name}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right">
            <thead className="border-b dark:border-gray-700">
              <tr>
                <th className="p-3">{t('warehouses.table.name')}</th>
                <th className="p-3">{t('warehouses.table.sku')}</th>
                <th className="p-3">{t('warehouses.table.balance')}</th>
                <th className="p-3">{t('warehouses.table.value')}</th>
              </tr>
            </thead>
            <tbody>
              {warehouseItems.map(item => (
                <tr key={item.id} className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <td className="p-3 font-medium">{item.name}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400">{item.sku}</td>
                  <td className="p-3">{item.balance} {item.unit}</td>
                  <td className="p-3">{formatCurrency(item.balance * item.costPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default WarehouseDetails;
