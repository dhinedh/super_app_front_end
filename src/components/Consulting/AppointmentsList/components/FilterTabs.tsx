import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './FilterTabsStyles';

interface FilterTabsProps {
  selected: 'all' | 'past' | 'upcoming';
  onSelect: (filter: 'all' | 'past' | 'upcoming') => void;
}

const FilterTabs: React.FC<FilterTabsProps> = ({ selected, onSelect }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.tab, selected === 'all' && styles.selectedTab]}
        onPress={() => onSelect('all')}
      >
        <Text style={[styles.tabText, selected === 'all' && styles.selectedText]}>
          All
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tab, selected === 'past' && styles.selectedTab]}
        onPress={() => onSelect('past')}
      >
        <Text style={[styles.tabText, selected === 'past' && styles.selectedText]}>
          Past
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.tab, selected === 'upcoming' && styles.selectedTab]}
        onPress={() => onSelect('upcoming')}
      >
        <Text style={[styles.tabText, selected === 'upcoming' && styles.selectedText]}>
          Upcoming
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default FilterTabs;