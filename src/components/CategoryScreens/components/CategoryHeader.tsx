import React from 'react';
import {View, Text, TouchableOpacity, TextInput} from 'react-native';
import {styles} from './CategoryHeaderStyles';

interface CategoryHeaderProps {
  title: string;
  showFilter?: boolean;
  onBack?: () => void;
  onFilterPress?: () => void;
}

const CategoryHeader = ({
  title,
  showFilter = false,
  onBack,
  onFilterPress,
}: CategoryHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        {onBack && (
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={onBack}
            activeOpacity={0.7}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
        {showFilter ? (
          <TouchableOpacity 
            style={styles.filterButton} 
            onPress={onFilterPress}
            activeOpacity={0.7}>
            <Text style={styles.filterIcon}>☰</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholderButton} />
        )}
      </View>

      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Search For Products"
          placeholderTextColor="#999999"
        />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>
    </View>
  );
};

export default CategoryHeader;