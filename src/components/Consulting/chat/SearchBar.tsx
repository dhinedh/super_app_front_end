import React from 'react';
import { View, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './SearchBarStyles';

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <Icon name="search-outline" size={20} color="#999" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="search..."
        placeholderTextColor="#999"
      />
    </View>
  );
};

export default SearchBar;