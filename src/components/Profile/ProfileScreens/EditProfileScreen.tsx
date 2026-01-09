import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../redux/store';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { ProfileStackParamList } from '../../../types/navigation';
import { PrimaryButton } from '../../common/CustomButtons';
import Icon from 'react-native-vector-icons/Ionicons';

const EditProfileScreen = () => {
  const userProfile = useSelector((state: RootState) => state.profile.user);
  const dispatch = useDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const [name, setName] = useState(userProfile?.name ?? '');
  const [email, setEmail] = useState(userProfile?.email ?? '');
  const [phone, setPhone] = useState(userProfile?.phone ?? '');

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <TouchableOpacity style={styles.avatarContainer}>
        <Image
          source={require('../../../../assets/images/profile-placeholder.png')}
          style={styles.avatar}
        />
        <View style={styles.cameraIcon}>
          <Icon name="camera" size={18} color="#fff" />
        </View>
      </TouchableOpacity>

      {/* Form */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </View>
      <View style={styles.inputGroupRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <TouchableOpacity style={styles.verifyBtn}>
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.inputGroupRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
          />
        </View>
        <TouchableOpacity style={styles.verifyBtn}>
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.saveButtonText}>Save Details</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingBottom: 80, // for spacing above button
  },
  avatarContainer: {
    alignSelf: 'center',
    marginTop: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 4,
  },
  inputGroup: {
    marginTop: 24,
  },
  inputGroupRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  verifyBtn: {
    backgroundColor: '#eee',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  verifyText: {
    fontSize: 14,
    color: '#000',
  },
  saveButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});