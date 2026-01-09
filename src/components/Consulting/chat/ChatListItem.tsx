import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './ChatListItemStyles';

const ChatListItem = ({ item, navigation }: any) => {
  const getActionButtons = () => {
    if (item.type === 'call') {
      return (
        <>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('VideoCall')}>
            <Text style={styles.primaryBtnText}>Join Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('ChatConversation', { doctor: item })}>
            <Text style={styles.secondaryBtnText}>Chat</Text>
          </TouchableOpacity>
        </>
      );
    } else if (item.type === 'scheduled') {
      return (
        <>
          <TouchableOpacity style={[styles.secondaryBtn, { opacity: 0.5 }]} disabled>
            <Text style={styles.secondaryBtnText}>Join Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('ChatConversation', { doctor: item })}>
            <Text style={styles.secondaryBtnText}>Chat</Text>
          </TouchableOpacity>
        </>
      );
    } else {
      return (
        <>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Review</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('ChatConversation', { doctor: item })}>
            <Text style={styles.secondaryBtnText}>Chat</Text>
          </TouchableOpacity>
        </>
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.credentials}>{item.credentials}</Text>
        <Text style={styles.specialty}>{item.specialty}</Text>
      </View>
      <View style={styles.actionContainer}>{getActionButtons()}</View>
    </View>
  );
};

export default ChatListItem;