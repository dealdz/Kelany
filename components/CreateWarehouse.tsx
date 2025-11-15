import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const CreateWarehouse: React.FC = () => {
  const { addWarehouse } = useAppContext();
  const { t, language } = useLocale();
  const navigate = useNavigate();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;


  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && location) {
      addWarehouse({ name, location, description });
      navigate('/warehouses');
    } else {
      alert(t('forms.alert.fillWarehouseName'));
    }
  };

  return (
    <div>
      <div className="mb-6">
        <Link to="/warehouses" className="flex items-center text-primary hover:underline">
          <ArrowIcon className="w-4 h-4 mx-2" />
          {t('warehouses.back')}
        </Link>
      </div>
      <PageHeader title={t('pageHeader.addWarehouse')} />

      <form onSubmit={handleSubmit}>
        <Card>
          <div className="space-y-4">
            <input type="text" placeholder={t('forms.warehouseName')} value={name} onChange={e => setName(e.target.value)} required className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" />
            <input type="text" placeholder={t('forms.location')} value={location} onChange={e => setLocation(e.target.value)} required className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background" />
            <textarea placeholder={t('forms.description')} value={description} onChange={e => setDescription(e.target.value)} className="w-full p-3 border rounded-md bg-light-surface dark:bg-dark-background h-24"></textarea>
          </div>
        </Card>
        <button type="submit" className="w-full mt-6 flex items-center justify-center bg-primary text-white px-4 py-3 rounded-lg hover:bg-primary-focus transition text-lg font-semibold">
          <Save className="w-5 h-5 me-2" /> {t('forms.save')} {t('forms.warehouse')}
        </button>
      </form>
    </div>
  );
};

export default CreateWarehouse;
