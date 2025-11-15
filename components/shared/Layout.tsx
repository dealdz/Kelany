import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Warehouse, ShoppingCart, ArrowRightLeft, Settings as SettingsIcon, UserCircle, Menu, Sun, Moon } from 'lucide-react';
import { useLocale } from '../../hooks/useLocale';
import { useAppContext } from '../../hooks/useAppContext';

const ThemeSwitcher = () => {
  const { theme, setTheme } = useAppContext();
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
    </button>
  );
};

const Layout: React.FC = () => {
  const { t, language } = useLocale();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const navItems = [
    { path: '/', name: t('nav.dashboard'), icon: LayoutDashboard },
    { path: '/warehouses', name: t('nav.warehouses'), icon: Warehouse },
    { path: '/orders', name: t('nav.orders'), icon: ShoppingCart },
    { path: '/transactions', name: t('nav.transactions'), icon: ArrowRightLeft },
    { path: '/settings', name: t('nav.settings'), icon: SettingsIcon },
  ];
  
  const navLinkClasses = 'flex items-center p-3 my-1 rounded-lg transition-colors';
  const activeClass = 'bg-primary text-white';
  const inactiveClass = 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700';

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center mb-8">
        <img src="https://picsum.photos/seed/stockpilot/40/40" alt="logo" className="h-10 w-10 rounded-full" />
        <h1 className="text-2xl font-display font-bold text-gray-800 dark:text-white mx-3">StockPilot</h1>
      </div>
      <nav className="flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end
            className={({ isActive }) => `${navLinkClasses} ${isActive ? activeClass : inactiveClass}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium mx-4">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto">
        <div className="flex items-center p-3 rounded-lg">
          <UserCircle className="w-8 h-8 text-gray-500" />
          <div className="mx-3">
            <p className="font-semibold text-gray-800 dark:text-white">Admin User</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">admin@stockpilot.com</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-light-background text-gray-900 dark:bg-dark-background dark:text-gray-100">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-light-surface dark:bg-dark-surface hidden md:flex flex-col border-e border-gray-200 dark:border-gray-700">
        <SidebarContent />
      </aside>
      
      {/* Mobile Sidebar (Drawer) */}
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden ${isSidebarOpen ? 'block' : 'hidden'}`} onClick={() => setIsSidebarOpen(false)}></div>
      <aside className={`fixed top-0 h-full bg-light-surface dark:bg-dark-surface z-40 transform transition-transform md:hidden ${isSidebarOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')} ${language === 'ar' ? 'right-0' : 'left-0'} w-64`}>
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Unified Header */}
        <header className="flex items-center justify-between p-4 bg-light-surface dark:bg-dark-surface border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 md:hidden">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-display font-bold md:hidden">StockPilot</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeSwitcher />
            <UserCircle className="w-8 h-8 text-gray-500 md:hidden" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </div>
        
        {/* Bottom Nav for Mobile */}
        <nav className="md:hidden bg-light-surface dark:bg-dark-surface border-t border-gray-200 dark:border-gray-700 grid grid-cols-5 gap-1 p-1">
            {navItems.map((item) => (
                <NavLink 
                    key={item.path} 
                    to={item.path} 
                    end
                    className={({ isActive }) => `flex flex-col items-center justify-center p-2 rounded-lg text-xs ${isActive ? 'text-primary' : 'text-gray-500'}`}
                >
                    <item.icon className="w-5 h-5 mb-1"/>
                    {item.name}
                </NavLink>
            ))}
        </nav>
      </main>
    </div>
  );
};

export default Layout;