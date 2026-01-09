
import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from './QuickActionsStyles';

const QuickActions = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.actionCard}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📦</Text>
        </View>
        <Text style={styles.actionText}>Order</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionCard}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>💬</Text>
        </View>
        <Text style={styles.actionText}>Online{'\n'}Consultant</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionCard}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🌿</Text>
        </View>
        <Text style={styles.actionText}>Herbopedia</Text>
      </TouchableOpacity>
    </View>
  );
};

export default QuickActions;