import {StyleSheet, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';

const ProfileIcon = () => {
  return (
    <View style={styles.container}>
      <Icon name="leaf" size={16} color="#000" />
    </View>
  );
};

export default ProfileIcon;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 1000,
    padding: 6,
  },

  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
});
