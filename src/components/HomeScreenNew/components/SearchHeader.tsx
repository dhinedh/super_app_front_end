
import React from 'react';
import {View, TextInput, TouchableOpacity, Text} from 'react-native';
import {styles} from './SearchHeaderStyles';

const SearchHeader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Search For Products"
          placeholderTextColor="#999999"
        />
        <TouchableOpacity style={styles.searchIcon}>
          <Text style={styles.iconText}>🔍</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.notificationButton}>
        <Text style={styles.iconText}>🔔</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.cartButton}>
        <Text style={styles.cartText}>🛒</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SearchHeader;
