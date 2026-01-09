import React, {useState} from 'react';
import {Modal, View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {styles} from './SortModalStyles';

interface SortModalProps {
  visible: boolean;
  onClose: () => void;
  onApplySort?: (sortOption: string) => void;
}

const SortModal = ({visible, onClose, onApplySort}: SortModalProps) => {
  const [activeTab, setActiveTab] = useState('Sort by');
  const [selected, setSelected] = useState('price-low');

  const sortOptions = [
    {id: 'price-low', label: 'Price: Low to high'},
    {id: 'price-high', label: 'Price: High to low'},
    {id: 'new', label: 'New arrivals'},
    {id: 'best', label: 'Best sellers'},
    {id: 'rating', label: 'Avg. customer review'},
  ];

  const handleClear = () => {
    setSelected('');
  };

  const handleApply = () => {
    if (onApplySort) {
      onApplySort(selected);
    }
    onClose();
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
            <Text style={styles.headerTitle}>sort</Text>
            <TouchableOpacity style={styles.filterIcon} onPress={onClose}>
              <Text style={styles.filterIconText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Location Bar */}
          <View style={styles.locationBar}>
            <View style={styles.locationInfo}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                Lorem Ipsum Palace, Work Tower...
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.changeButton}>Change</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mainContent}>
            {/* Left Column */}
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

            {/* Right Column - Sort Options */}
            <ScrollView style={styles.rightColumn}>
              <Text style={styles.sectionTitle}>Sort by</Text>
              {sortOptions.map(option => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    selected === option.id && styles.selectedOption,
                  ]}
                  onPress={() => setSelected(option.id)}>
                  <Text
                    style={[
                      styles.optionText,
                      selected === option.id && styles.selectedText,
                    ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Footer */}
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
    </Modal>
  );
};

export default SortModal;