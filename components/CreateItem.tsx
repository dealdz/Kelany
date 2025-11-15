import React, { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { Item } from '../types';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const CreateItem: React.FC = () => {
  const { warehouseId } = useParams<{ warehouseId: string }>();
  const { addItem, getWarehouseById } = useAppContext();
  const { t, language } = useLocale();
  const navigate = useNavigate();
  const warehouse = warehouseId ? getWarehouseById(warehouseId) : undefined;
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const [itemData, setItemData] = useState({
    name: '',
    sku: '',
    unit: 'pcs' as Item['unit'],
    balance: '',
    minThreshold: '',
    costPrice: '',
    sellPrice: '',
    category: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setItemData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemData.name && itemData.sku && warehouseId) {
      addItem({ 
        ...itemData, 
        warehouseId,
        unit: itemData.unit,
        balance: Number(itemData.balance) || 0,
        minThreshold: Number(itemData.minThreshold) || 10,
        costPrice: Number(itemData.costPrice) || 0,
        sellPrice: Number(itemData.sellPrice) || 0,
      });
      navigate(`/warehouses/${warehouseId}`);
    } else {
      alert(t('forms.alert.fillRequiredFields'));
    }
  };
  
  if (!warehouse) return <div>{t('warehouses.notFound')}</div>;

  return (
    <div>
      <div className="mb-6">
        <Link to={`/warehouses/${warehouseId}`} className="flex items-center text-primary hover:underline">
          <ArrowIcon className="w-4 h-4 mx-2" />
          {t('warehouses.back')}
        </Link>
      </div>
      <PageHeader title={t('pageHeader.addItem')} />

      <form onSubmit={handleSubmit}>
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" type="text" placeholder={t('forms.itemName')} value={itemData.name} onChange={handleChange} required className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" />
            <input name="sku" type="text" placeholder={t('forms.sku')} value={itemData.sku} onChange={handleChange} required className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" />
            <input name="category" type="text" placeholder={t('forms.category')} value={itemData.category} onChange={handleChange} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" />
            <select name="unit" value={itemData.unit} onChange={handleChange} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background">
                <option value="pcs">{t('forms.units.pcs')}</option>
                <option value="kg">{t('forms.units.kg')}</option>
                <option value="ltr">{t('forms.units.ltr')}</option>
                <option value="box">{t('forms.units.box')}</option>
            </select>
            <input name="balance" type="number" placeholder={t('forms.initialBalance')} value={itemData.balance} onChange={handleChange} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" min="0" />
            <input name="minThreshold" type="number" placeholder={t('forms.lowStockThreshold')} value={itemData.minThreshold} onChange={handleChange} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" min="0" />
            <input name="costPrice" type="number" placeholder={t('forms.costPrice')} value={itemData.costPrice} onChange={handleChange} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" min="0" step="0.01" />
            <input name="sellPrice" type="number" placeholder={t('forms.sellPrice')} value={itemData.sellPrice} onChange={handleChange} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" min="0" step="0.01" />
          </div>
        </Card>
        <button type="submit" className="w-full mt-6 flex items-center justify-center bg-primary text-white px-4 py-3 rounded-lg hover:bg-primary-focus transition text-lg font-semibold">
          <Save className="w-5 h-5 me-2" /> {t('forms.save')} {t('forms.item')}
        </button>
      </form>
    </div>
  );
};

export default CreateItem;
