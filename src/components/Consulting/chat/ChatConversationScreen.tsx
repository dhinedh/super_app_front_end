import React, {useState} from 'react';
import {View, FlatList, KeyboardAvoidingView, Platform, Alert} from 'react-native';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import AttachmentMenu from './AttachmentMenu';
import ChatOptionsMenu from './ChatOptionsMenu';
import {chatConversationStyles as styles} from './ChatConversationStyles';

interface Message {
  id: string;
  text: string;
  sender: 'doctor' | 'patient';
  type?: 'text';
}

const ChatConversationScreen = ({route, navigation}: any) => {
  const {doctor} = route.params || {doctor: {name: 'Dr. John Kelly'}};
  const [showAttachment, setShowAttachment] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {id: '1', text: 'Please tell me your problem.', sender: 'doctor', type: 'text'},
    {id: '2', text: 'I am suffering from fever and cold.', sender: 'patient', type: 'text'},
    {id: '3', text: 'Lorem Ipsum Lorem Ipsum', sender: 'doctor', type: 'text'},
    {id: '4', text: 'Thank you so much!', sender: 'patient', type: 'text'},
    {id: '5', text: "You're Welcome !", sender: 'doctor', type: 'text'},
    {id: '6', text: 'Thank you so much!', sender: 'patient', type: 'text'},
  ]);

  // Send text message - WORKS IMMEDIATELY!
  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'patient',
      type: 'text',
    };
    setMessages(prev => [...prev, newMessage]);
  };

  // Delete message - WORKS IMMEDIATELY!
  const handleDeleteMessage = (messageId: string) => {
    Alert.alert(
      'Delete Message',
      'Are you sure you want to delete this message?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMessages(prev => prev.filter(msg => msg.id !== messageId));
          },
        },
      ],
    );
  };

  // Placeholder handlers - No native dependencies needed
  const handleFileUpload = () => {
    setShowAttachment(false);
    Alert.alert('Coming Soon', 'File upload will be available in the next update!');
  };

  const handleImageUpload = () => {
    setShowAttachment(false);
    Alert.alert('Coming Soon', 'Image upload will be available in the next update!');
  };

  const handleCameraCapture = () => {
    setShowAttachment(false);
    Alert.alert('Coming Soon', 'Camera will be available in the next update!');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ChatHeader
        doctor={doctor}
        navigation={navigation}
        onOptionsPress={() => setShowOptions(true)}
      />

      <FlatList
        data={messages}
        renderItem={({item}) => (
          <MessageBubble message={item} onDelete={handleDeleteMessage} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messageList}
        inverted={false}
      />

      <ChatInput
        onAttachPress={() => setShowAttachment(true)}
        onSendMessage={handleSendMessage}
      />

      <AttachmentMenu
        visible={showAttachment}
        onClose={() => setShowAttachment(false)}
        onCamera={handleCameraCapture}
        onGallery={handleImageUpload}
        onDocument={handleFileUpload}
      />

      <ChatOptionsMenu
        visible={showOptions}
        onClose={() => setShowOptions(false)}
      />
    </KeyboardAvoidingView>
  );
};

export default ChatConversationScreen;