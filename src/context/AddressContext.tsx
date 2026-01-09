import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface Address {
  id: string;
  street: string;
  building: string;
  city: string;
  state: string;
  country: string;
  zip: string;
}

interface AddressContextProps {
  addresses: Address[];
  selectedAddressId: string;
  setSelectedAddressId: (id: string) => void;
  fetchAddresses: () => void;
  addAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  updateAddress: (id: string, updatedFields: Partial<Address>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
}

const AddressContext = createContext<AddressContextProps | undefined>(undefined);

export const AddressProvider = ({ children }: { children: ReactNode }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');

  // const fetchAddresses = async () => {
  //   try {
  //     const response = await fetch('http://192.168.2.31:8080/api/customer/address');
  //     if (response.ok) {
  //       const rawData = await response.json();
  //       const data = rawData.map((addr: any) => ({
  //         id: addr.id?.toString() || '',
  //         street: addr.addressLine || '',
  //         building: addr.label || '',
  //         city: addr.city || '',
  //         state: addr.state || '',
  //         country: 'Canada',
  //         zip: addr.zipCode || '',
  //       }));
  //       setAddresses(data);
  //       if (data.length > 0 && !selectedAddressId) {
  //         setSelectedAddressId(data[0].id);
  //       }
  //     } else {
  //       console.error('Failed to fetch addresses');
  //     }
  //   } catch (error) {
  //     console.error('Error fetching addresses:', error);
  //   }
  // };

  const fetchAddresses = async () => {
    try {
      // Dummy address data instead of API call
      const rawData = [
        {
          id: 1,
          addressLine: "123 Maple Street",
          label: "Apartment 4B",
          city: "Toronto",
          state: "Ontario",
          zipCode: "M5V 2T6"
        },
        {
          id: 2,
          addressLine: "456 Oak Avenue",
          label: "Unit 12",
          city: "Vancouver",
          state: "British Columbia",
          zipCode: "V6B 3K9"
        },
        {
          id: 3,
          addressLine: "789 Pine Road",
          label: "House",
          city: "Calgary",
          state: "Alberta",
          zipCode: "T2P 4R5"
        }
      ];
  
      const data = rawData.map((addr: any) => ({
        id: addr.id?.toString() || '',
        street: addr.addressLine || '',
        building: addr.label || '',
        city: addr.city || '',
        state: addr.state || '',
        country: 'Canada',
        zip: addr.zipCode || '',
      }));
  
      setAddresses(data);
      if (data.length > 0 && !selectedAddressId) {
        setSelectedAddressId(data[0].id);
      }
    } catch (error) {
      console.error('Error processing addresses:', error);
    }
  };

  const addAddress = async (address: Omit<Address, 'id'>) => {
    try {
      const response = await fetch('http://192.168.2.31:8080/api/customer/address', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          addressLine: address.street,
          label: address.building,
          city: address.city,
          state: address.state,
          zipCode: address.zip,
          recipientName: 'Mir Pasad',
          isDefault: false,
          customerId: '11111111-1111-1111-1111-111111111111' 
        }),
      });

      if (response.ok) {
        await fetchAddresses();
      } else {
        console.error('Failed to add address');
      }
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const updateAddress = async (id: string, updatedFields: Partial<Address>) => {
    try {
      const response = await fetch(`http://192.168.2.31:8080/api/customer/address/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          addressLine: updatedFields.street,
          label: updatedFields.building,
          city: updatedFields.city,
          state: updatedFields.state,
          zipCode: updatedFields.zip,
          recipientName: 'Mir Pasad',
          isDefault: false,
          customerId: '11111111-1111-1111-1111-111111111111' 
        }),
      });
      if (response.ok) {
        await fetchAddresses();
      } else {
        console.error('Failed to update address');
      }
    } catch (error) {
      console.error('Error updating address:', error);
    }
  };

  const deleteAddress = async (id: string) => {
    try {
      const response = await fetch(`http://192.168.2.31:8080/api/customer/address/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        await fetchAddresses();
        if (selectedAddressId === id) {
          const remaining = addresses.filter((a) => a.id !== id);
          if (remaining.length > 0) {
            setSelectedAddressId(remaining[0].id);
          } else {
            setSelectedAddressId('');
          }
        }
      } else {
        console.error('Failed to delete address');
      }
    } catch (error) {
      console.error('Error deleting address:', error);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  return (
    <AddressContext.Provider
      value={{
        addresses,
        selectedAddressId,
        setSelectedAddressId,
        fetchAddresses,
        addAddress,
        updateAddress,
        deleteAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within AddressProvider');
  }
  return context;
};
