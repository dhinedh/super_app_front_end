import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {chatInputStyles as styles} from './ChatInputStyles';

interface ChatInputProps {
  onAttachPress: () => void;
  onSendMessage: (text: string) => void;
}

const ChatInput = ({onAttachPress, onSendMessage}: ChatInputProps) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.attachButton} onPress={onAttachPress}>
        <Icon name="add" size={24} color="#fff" />
      </TouchableOpacity>

      <View style={styles.inputContainer}>
        <TouchableOpacity>
          <Icon name="happy-outline" size={22} color="#5a8f7b" />
        </TouchableOpacity>
        
        <TextInput
          style={styles.input}
          placeholder="Type Your Message ...."
          placeholderTextColor="#999"
          value={message}
          onChangeText={setMessage}
          multiline
        />

        <TouchableOpacity onPress={handleSend}>
          <Icon name="send" size={22} color={message.trim() ? '#2d5f4d' : '#5a8f7b'} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.voiceButton}>
        <Icon name="mic" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default ChatInput;