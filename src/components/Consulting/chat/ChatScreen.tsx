import React, {useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ChatListItem from './ChatListItem';
import SearchBar from './SearchBar';
import {chatScreenStyles as styles} from './ChatScreenStyles';

const ChatScreen = ({navigation}: any) => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const chats = [
    {id: '1', name: 'Dr. Charlie Dettman', credentials: 'M.A., M.Ed, MHC-LP', 
     specialty: 'Neurologist', status: 'active', type: 'call'},
    {id: '2', name: 'Dr. Charlie Dettman', credentials: 'M.A., M.Ed, MHC-LP',
     specialty: 'Neurologist', status: 'scheduled', type: 'scheduled'},
    {id: '3', name: 'Dr. Charlie Dettman', credentials: 'M.A., M.Ed, MHC-LP',
     specialty: 'Neurologist', status: 'completed', type: 'review'},
    {id: '4', name: 'Dr. Charlie Dettman', credentials: 'M.A., M.Ed, MHC-LP',
     specialty: 'Neurologist', status: 'completed', type: 'review'},
    {id: '5', name: 'Dr. Charlie Dettman', credentials: 'M.A., M.Ed, MHC-LP',
     specialty: 'Neurologist', status: 'completed', type: 'review'},
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="menu-outline" size={28} color="#333" />
        <Text style={styles.headerTitle}>Chats</Text>
        <View style={{width: 28}} />
      </View>
      
      <SearchBar />
      
      <View style={styles.filterContainer}>
        {['All', 'Past', 'Upcoming'].map(filter => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterBtn, activeFilter === filter && styles.activeFilter]}
            onPress={() => setActiveFilter(filter)}>
            <Text style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={chats}
        renderItem={({item}) => <ChatListItem item={item} navigation={navigation} />}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default ChatScreen;