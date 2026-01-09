import React, {createContext, useContext} from 'react';
import {Order} from '../types/order';

const OrderContext = createContext<Order | null>(null);

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('OrderContext not found');
  return context;
};

export const OrderProvider = ({
  order,
  children,
}: {
  order: Order;
  children: React.ReactNode;
}) => {
  return (
    <OrderContext.Provider value={order}>{children}</OrderContext.Provider>
  );
};
