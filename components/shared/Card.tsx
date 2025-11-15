
import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-light-surface dark:bg-dark-surface rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
