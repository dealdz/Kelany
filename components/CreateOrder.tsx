import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Trash2, ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { OrderItem } from '../types';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const CreateOrder: React.FC = () => {
  const { items, addOrder } = useAppContext();
  const { t, language } = useLocale();
  const navigate = useNavigate();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const [clientName, setClientName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [orderItems, setOrderItems] = useState<Partial<OrderItem>[]>([{ itemId: '', quantityRequested: 1 }]);

  const handleItemChange = <T,>(index: number, field: keyof OrderItem, value: T) => {
    const newItems = [...orderItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setOrderItems(newItems);
  };

  const addOrderItem = () => {
    setOrderItems([...orderItems, { itemId: '', quantityRequested: 1 }]);
  };

  const removeOrderItem = (index: number) => {
    const newItems = orderItems.filter((_, i) => i !== index);
    setOrderItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalOrderItems = orderItems
      .filter(item => item.itemId && item.quantityRequested && Number(item.quantityRequested) > 0)
      .map((item, index) => ({
        id: `oi-new-${index}-${Date.now()}`,
        itemId: item.itemId!,
        quantityRequested: Number(item.quantityRequested),
        quantityShipped: 0,
      }));

    if (finalOrderItems.length > 0 && clientName && contact) {
      addOrder({
        clientName,
        contact,
        notes,
        items: finalOrderItems,
      });
      navigate('/orders');
    } else {
      alert(t('forms.alert.fillClientAndItems'));
    }
  };

  return (
    <div>
       <div className="mb-6">
        <Link to="/orders" className="flex items-center text-primary hover:underline">
          <ArrowIcon className="w-4 h-4 mx-2" />
          {t('orders.back')}
        </Link>
      </div>
      <PageHeader title={t('pageHeader.createOrder')} />

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h2 className="text-xl font-semibold mb-4">{t('orders.itemsInOrder')}</h2>
              {orderItems.map((orderItem, index) => (
                <div key={index} className="flex flex-wrap items-center gap-2 mb-4 p-3 border dark:border-gray-700 rounded-lg">
                  <select
                    value={orderItem.itemId}
                    onChange={(e) => handleItemChange(index, 'itemId', e.target.value)}
                    className="flex-1 min-w-[200px] p-2 border rounded-md bg-light-surface dark:bg-dark-background"
                  >
                    <option value="">{t('forms.selectItem')}</option>
                    {items.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.name} (SKU: {item.sku}) - Stock: {item.balance}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder={t('forms.quantity')}
                    value={orderItem.quantityRequested}
                    onChange={(e) => handleItemChange(index, 'quantityRequested', parseInt(e.target.value, 10) || 1)}
                    className="w-24 p-2 border rounded-md bg-light-surface dark:bg-dark-background"
                    min="1"
                  />
                  <button type="button" onClick={() => removeOrderItem(index)} className="p-2 text-red-500 hover:text-red-700">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addOrderItem} className="flex items-center text-primary font-semibold">
                <Plus size={20} className="me-1" /> {t('forms.add')} {t('forms.item')}
              </button>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold mb-4">{t('orders.client')}</h2>
              <div className="space-y-4">
                <input type="text" placeholder={t('forms.clientName')} value={clientName} onChange={e => setClientName(e.target.value)} required className="w-full p-2 border rounded-md bg-light-surface dark:bg-dark-background" />
                <input type="text" placeholder={t('forms.contactInfo')} value={contact} onChange={e => setContact(e.target.value)} required className="w-full p-2 border rounded-md bg-light-surface dark:bg-dark-background" />
                <textarea placeholder={t('forms.notes')} value={notes} onChange={e => setNotes(e.target.value)} className="w-full p-2 border rounded-md bg-light-surface dark:bg-dark-background h-24"></textarea>
              </div>
            </card>
            <button type="submit" className="w-full flex items-center justify-center bg-primary text-white px-4 py-3 rounded-lg hover:bg-primary-focus transition text-lg font-semibold">
              <Save className="w-5 h-5 me-2" /> {t('forms.create')} {t('forms.order')}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateOrder;