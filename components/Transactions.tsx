import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpCircle, ArrowDownCircle, Plus } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useLocale } from '../hooks/useLocale';
import { StockTransaction, TransactionType } from '../types';
import { formatDate } from '../utils/helpers';
import PageHeader from './shared/PageHeader';
import Card from './shared/Card';

const TransactionRow: React.FC<{ transaction: StockTransaction }> = ({ transaction }) => {
  const { getItemById, getWarehouseById } = useAppContext();
  const { t } = useLocale();
  const item = getItemById(transaction.itemId);
  const warehouse = getWarehouseById(transaction.warehouseId);
  const isGin = transaction.type === TransactionType.GIN;
  const isValidDate = transaction.date instanceof Date && !isNaN(transaction.date.getTime());

  return (
    <tr className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">
      <td className="p-3">
        <div className="flex items-center">
          {isGin ? <ArrowUpCircle className="w-5 h-5 me-3 text-green-500" /> : <ArrowDownCircle className="w-5 h-5 me-3 text-red-500" />}
          <div>
            <p className="font-medium">{item?.name || t('dashboard.unknown') + ' ' + t('forms.item')}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{item?.sku}</p>
          </div>
        </div>
      </td>
      <td className="p-3">
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${isGin ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
          {isGin ? t('transactions.type.in') : t('transactions.type.out')}
        </span>
      </td>
      <td className={`p-3 font-semibold ${isGin ? 'text-green-600' : 'text-red-600'}`}>
        {isGin ? '+' : '-'} {transaction.quantity}
      </td>
      <td className="p-3 text-gray-600 dark:text-gray-300">{warehouse?.name || t('dashboard.unknown')}</td>
      <td className="p-3 text-gray-500 dark:text-gray-400">{isValidDate ? formatDate(transaction.date) : t('dashboard.unknown')}</td>
    </tr>
  );
};


const Transactions: React.FC = () => {
  const { transactions } = useAppContext();
  const { t } = useLocale();
  
  const sortedTransactions = [...transactions].sort((a,b) => {
    const dateA = a.date instanceof Date ? a.date.getTime() : 0;
    const dateB = b.date instanceof Date ? b.date.getTime() : 0;
    return dateB - dateA;
  });

  return (
    <div>
      <PageHeader title={t('transactions.title')}>
        <Link to="/transactions/new" className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-focus transition">
          <Plus className="w-5 h-5 me-2" />
          {t('pageHeader.newTransaction')}
        </Link>
      </PageHeader>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right">
            <thead className="border-b dark:border-gray-700">
              <tr>
                <th className="p-3">{t('transactions.table.item')}</th>
                <th className="p-3">{t('transactions.table.type')}</th>
                <th className="p-3">{t('transactions.table.quantity')}</th>
                <th className="p-3">{t('transactions.table.warehouse')}</th>
                <th className="p-3">{t('transactions.table.date')}</th>
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.map(transaction => (
                <TransactionRow key={transaction.id} transaction={transaction} />
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Transactions;