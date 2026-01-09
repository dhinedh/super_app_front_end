import React, {createContext, useContext} from 'react';
import {Product} from '../types/product';

const ProductContext = createContext<Product | null>(null);

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('ProductContext not found');
  return context;
};

export const ProductProvider = ({
  product,
  children,
}: {
  product: Product;
  children: React.ReactNode;
}) => {
  return (
    <ProductContext.Provider value={product}>
      {children}
    </ProductContext.Provider>
  );
};
