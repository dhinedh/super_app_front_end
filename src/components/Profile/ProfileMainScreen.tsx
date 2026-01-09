import React from 'react';
import {View, Text, TouchableOpacity, ScrollView, Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {
  ProfileStackParamList,
  RootStackParamList,
} from '../../types/navigation';
import {RootState} from '../../redux/store';
import {signOut} from '../../redux/slices/authSlice';
import {clearProfile} from '../../redux/slices/profileSlice';
import {SafeAreaView} from 'react-native-safe-area-context';
import ProfileStyles from './ProfileStyles';
import {PrimaryButton} from '../common/Buttons/PrimaryButton';
// import {TabNavbar} from '../TopNavigationBar/TabNavbar';

const ProfileScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const rootNavigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.profile.user);

  const handleSignOut = () => {
    dispatch(signOut());
    dispatch(clearProfile());
    rootNavigation.replace('SignIn');
  };

  const menuItems = [
    {label: 'Personal Details', route: 'PersonalDetails'},
    {label: 'Manage Address', route: 'ManageAddress'},
    {label: 'Manage Payment Method', route: 'ManagePayment'},
    {label: 'My Orders', route: 'OrderStack'},
    {label: 'Personal Health Profile', route: 'HealthProfile'},
    {label: 'Insurance Details', route: 'InsuranceDetails'},
    {label: 'Refer & Earn', route: 'ReferEarn'},
  ] as const;

  return (
    <SafeAreaView edges={['top']} style={ProfileStyles.container}>
      {/* Hide location icon in the top bar */}
      {/* <TabNavbar showLocation={false} /> */}

      <ScrollView contentContainerStyle={ProfileStyles.scroll}>
        {/* Section Title */}
        <View style={ProfileStyles.sectionTitle}>
          <Text style={ProfileStyles.title}>My Profile</Text>
          <TouchableOpacity>
            <Text style={ProfileStyles.icon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Avatar & Info */}
        <View style={ProfileStyles.profileCard}>
          <Image
            source={require('../../../assets/images/profile-placeholder.png')}
            style={ProfileStyles.avatar}
          />
          <Text style={ProfileStyles.name}>{user?.name ?? 'John Doe'}</Text>
          <Text style={ProfileStyles.email}>
            {user?.email ?? 'john@example.com'}
          </Text>
        </View>

        {/* Menu List  */}
        <View style={ProfileStyles.menuList}>
          {menuItems.map(item => (
            <TouchableOpacity
              key={item.label}
              style={ProfileStyles.menuItem}
              onPress={() => navigation.navigate(item.route)}>
              <Text style={ProfileStyles.menuText}>{item.label}</Text>
              <Text style={ProfileStyles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <View style={ProfileStyles.logoutContainer}>
        <PrimaryButton
          buttonText={'Logout'}
          onPress={handleSignOut}
          style={{margin: 24}}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;
