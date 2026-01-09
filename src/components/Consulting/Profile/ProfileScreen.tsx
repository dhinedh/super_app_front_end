import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ProfileMenuItem from './ProfileMenuItem';
import { styles } from './ProfileScreenStyles';

const ProfileScreen = ({ navigation }: any) => {
  const menuItems = [
    { icon: 'person-outline', label: 'Personal Details', screen: 'PersonalDetails' },
    { icon: 'card-outline', label: 'Manage Payment Method', screen: 'ManagePayment' },
    { icon: 'medical', label: 'Personal Health Profile', screen: 'PersonalHealthProfile', iconType: 'MaterialCommunityIcons' },
    { icon: 'flask', label: 'Lab Tests & Health Records', screen: 'LabTests', iconType: 'MaterialCommunityIcons' },
    { icon: 'file-tray-full', label: 'Insurance Details', screen: 'InsuranceDetails', iconType: 'MaterialCommunityIcons' },
    { icon: 'wallet-outline', label: 'Wallet', screen: 'Wallet' },
    { icon: 'share-outline', label: 'Refer & Earn App', screen: 'ReferEarn' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView>
        <View style={styles.profileSection}>
          <View style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Jiaying Feng</Text>
            <Text style={styles.email}>xyz@lorem.com</Text>
          </View>
          <TouchableOpacity>
            <Icon name="settings-outline" size={28} color="#333" />
          </TouchableOpacity>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <ProfileMenuItem key={index} item={item} navigation={navigation} />
          ))}
          <TouchableOpacity style={styles.menuItem}>
            <Icon name="power-outline" size={24} color="#333" />
            <Text style={styles.menuText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;