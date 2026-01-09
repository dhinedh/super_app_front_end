import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { styles } from './ChatOptionsMenuStyles';

interface ChatOptionsMenuProps {
  visible: boolean;
  onClose: () => void;
}

const ChatOptionsMenu = ({ visible, onClose }: ChatOptionsMenuProps) => {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <Text style={styles.menuText}>Share Insurance</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <Text style={[styles.menuText, styles.deleteText]}>Delete Chat</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default ChatOptionsMenu;