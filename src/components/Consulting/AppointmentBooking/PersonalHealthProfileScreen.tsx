import React from 'react';
import {View, Text, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ProfileCard from './components/ProfileCard';
import AddProfileButton from './components/AddProfileButton';
import styles from './PersonalHealthProfileStyles';

const PersonalHealthProfileScreen = ({navigation}: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Personal health profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>Register your health profile with us</Text>

        <ProfileCard
          name="Jiaying Feng"
          subtitle="Account Holder"
          onPress={() => navigation.navigate('NewProfile')}
        />

        <AddProfileButton
          title="Add Child Profile (less than 18 years old)"
          onPress={() => navigation.navigate('NewProfile')}
        />

        <AddProfileButton
          title="Add New Profile"
          onPress={() => navigation.navigate('NewProfile')}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PersonalHealthProfileScreen;