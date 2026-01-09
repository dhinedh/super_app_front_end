import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { ProfileStackParamList } from '../../../types/navigation';

const PersonalDetailsScreen = () => {
  const user = useSelector((state: RootState) => state.profile.user);
  const navigation =
    useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Avatar */}
        <Image
          source={require('../../../../assets/images/profile-placeholder.png')}
          style={styles.avatar}
        />

        {/* Fields */}
        <View style={styles.fieldBox}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user?.name ?? 'John Doe'}</Text>
        </View>
        <View style={styles.fieldBox}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user?.email ?? 'john@example.com'}</Text>
        </View>
        <View style={styles.fieldBox}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{user?.phone ?? '+91-9876543210'}</Text>
        </View>
      </ScrollView>

      {/* Edit Button at bottom */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditProfile')}
      >
        <Text style={styles.editButtonText}>Edit Details</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PersonalDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 24,
    paddingBottom: 80,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 32,
  },
  fieldBox: {
    width: '100%',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  editButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});