import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { TransactionType } from '../types';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const CreateTransaction: React.FC = () => {
  const { items, addTransaction } = useAppContext();
  const { t, language } = useLocale();
  const navigate = useNavigate();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const [itemId, setItemId] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.GIN);
  const [quantity, setQuantity] = useState(1);
  const [orderId, setOrderId] = useState('');

  const selectedItem = items.find(i => i.id === itemId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) {
        alert(t('forms.alert.selectItem'));
        return;
    }

    if (type === TransactionType.GOUT && quantity > selectedItem.balance) {
        alert(t('forms.alert.quantityExceedsBalance'));
        return;
    }
    
    addTransaction({
        itemId,
        warehouseId: selectedItem.warehouseId,
        orderId: orderId || undefined,
        quantity,
        type
    });
    navigate('/transactions');
  };

  return (
    <div>
      <div className="mb-6">
        <Link to="/transactions" className="flex items-center text-primary hover:underline">
          <ArrowIcon className="w-4 h-4 mx-2" />
          {t('transactions.back')}
        </Link>
      </div>
      <PageHeader title={t('pageHeader.newTransaction')} />

      <form onSubmit={handleSubmit}>
        <Card>
          <div className="space-y-4">
             <select
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                required
                className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background"
              >
                <option value="">{t('forms.selectItem')}</option>
                {items.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} (SKU: {item.sku}) - Stock: {item.balance}
                  </option>
                ))}
              </select>

              <select
                value={type}
                onChange={(e) => setType(e.target.value as TransactionType)}
                required
                className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background"
              >
                <option value={TransactionType.GIN}>{t('forms.stockIn')}</option>
                <option value={TransactionType.GOUT}>{t('forms.stockOut')}</option>
              </select>

              <input type="number" placeholder={t('forms.quantity')} value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))} required className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" min="1" />
              <input type="text" placeholder={t('forms.orderIdOptional')} value={orderId} onChange={e => setOrderId(e.target.value)} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" />

          </div>
        </Card>
        <button type="submit" className="w-full mt-6 flex items-center justify-center bg-primary text-white px-4 py-3 rounded-lg hover:bg-primary-focus transition text-lg font-semibold">
          <Save className="w-5 h-5 me-2" /> {t('forms.record')} {t('forms.transaction')}
        </button>
      </form>
    </div>
  );
};

export default CreateTransaction;
