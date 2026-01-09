import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ChatScreen from '../components/Consulting/chat/ChatScreen';
import ChatConversationScreen from '../components/Consulting/chat/ChatConversationScreen';
import VideoCallScreen from '../components/Consulting/chat/VideoCallScreen';

const ChatStack = createNativeStackNavigator();

export function ChatStackNavigator() {
  return (
    <ChatStack.Navigator screenOptions={{headerShown: false}}>
      <ChatStack.Screen name="ChatList" component={ChatScreen} />
      <ChatStack.Screen name="ChatConversation" component={ChatConversationScreen} />
      <ChatStack.Screen name="VideoCall" component={VideoCallScreen} />
    </ChatStack.Navigator>
  );
}

// Update your ConsultingTabNavigator.tsx to use ChatStackNavigator instead of ChatScreen:
// Replace this line:
//   <Tab.Screen name="Chat" component={ChatScreen} />
// With:
//   <Tab.Screen name="Chat" component={ChatStackNavigator} />