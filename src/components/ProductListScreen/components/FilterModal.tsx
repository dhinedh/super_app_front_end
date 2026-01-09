import React, {useState} from 'react';
import {Modal, View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {styles} from './FilterModalStyles';
import ChangeAddressModal from './ChangeAddressModal';

interface Address {
  id: string;
  name: string;
  address: string;
  type: 'Home' | 'Work' | 'Other' | 'Current';
}

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApplyFilters?: (filters: any) => void;
}

const FilterModal = ({visible, onClose, onApplyFilters}: FilterModalProps) => {
  const [activeTab, setActiveTab] = useState('Delivery');
  const [selectedDelivery, setSelectedDelivery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSellers, setSelectedSellers] = useState<string[]>([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address>({
    id: '1',
    name: 'Home',
    address: 'Lorem Ipsum Palace, Work Tower...',
    type: 'Home',
  });

  const toggleSeller = (seller: string) => {
    setSelectedSellers(prev =>
      prev.includes(seller)
        ? prev.filter(s => s !== seller)
        : [...prev, seller],
    );
  };

  const handleClear = () => {
    setSelectedDelivery('');
    setSelectedDate('');
    setSelectedSellers([]);
  };

  const handleApply = () => {
    if (onApplyFilters) {
      onApplyFilters({
        delivery: selectedDelivery,
        date: selectedDate,
        sellers: selectedSellers,
        address: selectedAddress,
      });
    }
    onClose();
  };

  const handleAddressSelect = (address: Address) => {
    setSelectedAddress(address);
  };

  const renderRightContent = () => {
    switch (activeTab) {
      case 'Delivery':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery</Text>
            <TouchableOpacity
              style={[
                styles.optionButton,
                selectedDelivery === 'tomorrow' && styles.selectedOption,
              ]}
              onPress={() => setSelectedDelivery('tomorrow')}>
              <Text style={styles.optionText}>Get it by tomorrow</Text>
            </TouchableOpacity>
          </View>
        );

      case 'Price and Deals':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Price and Deals</Text>
            <TouchableOpacity
              style={[
                styles.optionButton,
                selectedDate === 'nov15' && styles.selectedOption,
              ]}
              onPress={() => setSelectedDate('nov15')}>
              <Text style={styles.optionText}>Before Nov 15, 2025</Text>
            </TouchableOpacity>
          </View>
        );

      case 'Popular Brand':
        return (
          <View style={styles.section}>
            <Text style={styles.subTitle}>Seller</Text>
            {['Marvellous group', 'Smiths pharmacy', 'The value vault CA'].map(
              seller => (
                <TouchableOpacity
                  key={seller}
                  style={[
                    styles.optionButton,
                    selectedSellers.includes(seller) && styles.selectedOption,
                  ]}
                  onPress={() => toggleSeller(seller)}>
                  <Text style={styles.optionText}>{seller}</Text>
                </TouchableOpacity>
              ),
            )}
          </View>
        );

      case 'Customer reviews':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Customer reviews</Text>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>⭐⭐⭐⭐⭐ & Up</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>⭐⭐⭐⭐ & Up</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>⭐⭐⭐ & Up</Text>
            </TouchableOpacity>
          </View>
        );

      case 'New arrivals':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>New arrivals</Text>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Last 30 days</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Last 90 days</Text>
            </TouchableOpacity>
          </View>
        );

      case 'Made in':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Made in</Text>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>India</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>USA</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Canada</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>UK</Text>
            </TouchableOpacity>
          </View>
        );

      case 'Sort by':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sort by</Text>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Price: Low to high</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Price: High to low</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>New arrivals</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Best sellers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionText}>Avg. customer review</Text>
            </TouchableOpacity>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>filter</Text>
            <TouchableOpacity style={styles.filterIcon} onPress={onClose}>
              <Text style={styles.filterIconText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Location Bar - Shows selected address */}
          <View style={styles.locationBar}>
            <View style={styles.locationInfo}>
              <Text style={styles.locationIcon}>📍</Text>
              <View style={styles.locationTextContainer}>
                <Text style={styles.locationName}>{selectedAddress.name}</Text>
                <Text style={styles.locationText} numberOfLines={1}>
                  {selectedAddress.address}
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => setShowAddressModal(true)}>
              <Text style={styles.changeButton}>Change</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mainContent}>
            {/* Left Column - Categories */}
            <View style={styles.leftColumn}>
              {[
                'Delivery',
                'Price and Deals',
                'Popular Brand',
                'Customer reviews',
                'New arrivals',
                'Made in',
                'Sort by',
              ].map(tab => (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.categoryTab,
                    activeTab === tab && styles.activeCategoryTab,
                  ]}
                  onPress={() => setActiveTab(tab)}>
                  <Text
                    style={[
                      styles.categoryText,
                      activeTab === tab && styles.activeCategoryText,
                    ]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Right Column - Dynamic Content */}
            <ScrollView style={styles.rightColumn} showsVerticalScrollIndicator={false}>
              {renderRightContent()}
            </ScrollView>
          </View>

          {/* Footer Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.showResultButton}
              onPress={handleApply}>
              <Text style={styles.showResultText}>Show Result</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Change Address Modal */}
      <ChangeAddressModal
        visible={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        onSelectAddress={handleAddressSelect}
        currentAddress={selectedAddress.address}
      />
    </Modal>
  );
};

export default FilterModal;