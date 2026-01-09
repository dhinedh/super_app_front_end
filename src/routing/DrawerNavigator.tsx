import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useDispatch, useSelector } from 'react-redux';
import { signOut } from '../redux/slices/authSlice';
import { Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TabNavigator from './TabNavigator';
import { RootState } from '../redux/types';
// import VideoCallScreen from '../screens/VideoCallScreen';
// import DictionaryScreen from '../screens/DictionaryScreen';
// import ChattingAppScreen from '../screens/ChattingAppScreen';
import { DrawerParamList } from '../types/navigation';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerNavigator() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleSignOut = async () => {
    try {
      await AsyncStorage.removeItem('jwtToken');
      dispatch(signOut());
    } catch (error) {
      console.error('Sign-out error:', error);
      Alert.alert('Error', 'Failed to sign out. Please try again.');
    }
  };

  return (
    <Drawer.Navigator
      screenOptions={{
        drawerStyle: styles.drawerStyle,
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#666',
        headerShown: false,
        swipeEnabled: false,
      }}
      drawerContent={(props) => (
        <View style={styles.drawerContent}>
          <View style={styles.header}>
            <Text style={styles.headerText}>{user ? `Hi, ${user.email}` : 'Welcome'}</Text>
          </View>
          <TouchableOpacity
            style={styles.drawerItem}
            onPress={() => props.navigation.navigate('VideoCall')}
          >
            <Icon name="videocam-outline" size={24} color="#666" />
            <Text style={styles.drawerItemText}>Video Call</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItem}
            onPress={() => props.navigation.navigate('Dictionary')}
          >
            <Icon name="book-outline" size={24} color="#666" />
            <Text style={styles.drawerItemText}>Dictionary</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItem}
            onPress={() => props.navigation.navigate('ChattingApp')}
          >
            <Icon name="chatbox-outline" size={24} color="#666" />
            <Text style={styles.drawerItemText}>Chatting App</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.drawerItem} onPress={handleSignOut}>
            <Icon name="log-out-outline" size={24} color="#666" />
            <Text style={styles.drawerItemText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      )}
    >
      <Drawer.Screen name="Tabs" component={TabNavigator} />
      {/* <Drawer.Screen name="VideoCall" component={VideoCallScreen} /> */}
      {/* <Drawer.Screen name="Dictionary" component={DictionaryScreen} /> */}
      {/* <Drawer.Screen name="ChattingApp" component={ChattingAppScreen} /> */}
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerStyle: {
    backgroundColor: '#fff',
    width: 250,
  },
  drawerContent: {
    flex: 1,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  drawerItemText: {
    fontSize: 16,
    marginLeft: 10,
  },
});