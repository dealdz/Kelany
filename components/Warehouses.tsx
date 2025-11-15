import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Package } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const Warehouses: React.FC = () => {
  const { warehouses, items } = useAppContext();
  const { t } = useLocale();

  const getItemCount = (warehouseId: string) => {
    return items.filter(item => item.warehouseId === warehouseId).length;
  };

  return (
    <div>
      <PageHeader title={t('warehouses.title')}>
        <Link to="/warehouses/new" className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-focus transition">
          <Plus className="w-5 h-5 me-2" />
          {t('pageHeader.addWarehouse')}
        </Link>
      </PageHeader>
      
      <div className="space-y-4">
        {warehouses.map(warehouse => (
          <Link to={`/warehouses/${warehouse.id}`} key={warehouse.id}>
            <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-primary">{warehouse.name}</h2>
                  <p className="text-gray-500 dark:text-gray-400">{warehouse.location}</p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center text-gray-600 dark:text-gray-300">
                   <Package className="w-5 h-5 me-2"/>
                   <span className="font-medium">{getItemCount(warehouse.id)} {t('warehouses.itemCount')}</span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Warehouses;
