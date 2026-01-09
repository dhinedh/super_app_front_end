import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {messageBubbleStyles as styles} from './MessageBubbleStyles';

interface Message {
  id: string;
  text: string;
  sender: 'doctor' | 'patient';
  type?: 'text' | 'image' | 'file';
  fileUri?: string;
  fileName?: string;
}

interface MessageBubbleProps {
  message: Message;
  onDelete?: (messageId: string) => void;
}

const MessageBubble = ({message, onDelete}: MessageBubbleProps) => {
  const isPatient = message.sender === 'patient';

  return (
    <View style={[styles.container, isPatient ? styles.patientContainer : styles.doctorContainer]}>
      <View style={[styles.bubble, isPatient ? styles.patientBubble : styles.doctorBubble]}>
        {message.type === 'image' && message.fileUri ? (
          <Image 
            source={{uri: message.fileUri}} 
            style={styles.image}
            resizeMode="cover"
          />
        ) : message.type === 'file' ? (
          <View style={styles.fileContainer}>
            <Icon name="document-outline" size={24} color={isPatient ? '#fff' : '#333'} />
            <Text 
              style={[styles.text, isPatient ? styles.patientText : styles.doctorText]}
              numberOfLines={1}
            >
              {message.fileName || message.text}
            </Text>
          </View>
        ) : (
          <Text style={[styles.text, isPatient ? styles.patientText : styles.doctorText]}>
            {message.text}
          </Text>
        )}
      </View>
      
      {isPatient && onDelete && (
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => onDelete(message.id)}
        >
          <Icon name="trash-outline" size={18} color="#999" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default MessageBubble;