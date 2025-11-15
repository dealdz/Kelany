import React, { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, children }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
      <h1 className="text-3xl font-bold font-display text-gray-800 dark:text-white mb-4 md:mb-0">
        {title}
      </h1>
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        {children}
      </div>
    </div>
  );
};

export default PageHeader;
