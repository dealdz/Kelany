import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { LocaleProvider } from './contexts/LocaleContext';
import Layout from './components/shared/Layout';
import Dashboard from './components/Dashboard';
import Warehouses from './components/Warehouses';
import WarehouseDetails from './components/WarehouseDetails';
import Orders from './components/Orders';
import OrderDetails from './components/OrderDetails';
import CreateOrder from './components/CreateOrder';
import Transactions from './components/Transactions';
import Settings from './components/Settings';
import CreateWarehouse from './components/CreateWarehouse';
import CreateItem from './components/CreateItem';
import CreateTransaction from './components/CreateTransaction';

const App: React.FC = () => {
  return (
    <LocaleProvider>
      <AppProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="warehouses" element={<Warehouses />} />
              <Route path="warehouses/new" element={<CreateWarehouse />} />
              <Route path="warehouses/:warehouseId" element={<WarehouseDetails />} />
              <Route path="warehouses/:warehouseId/items/new" element={<CreateItem />} />
              <Route path="orders" element={<Orders />} />
              <Route path="orders/new" element={<CreateOrder />} />
              <Route path="orders/:orderId" element={<OrderDetails />} />
              <Route path="transactions" element={<Transactions />} />
              <Route path="transactions/new" element={<CreateTransaction />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </HashRouter>
      </AppProvider>
    </LocaleProvider>
  );
};

export default App;
