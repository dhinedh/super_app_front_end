import React from 'react';
import {View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {attachmentMenuStyles as styles} from './AttachmentMenuStyles';

interface AttachmentMenuProps {
  visible: boolean;
  onClose: () => void;
  onCamera: () => void;
  onGallery: () => void;
  onDocument: () => void;
}

const AttachmentMenu = ({visible, onClose, onCamera, onGallery, onDocument}: AttachmentMenuProps) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.menu}>
              <TouchableOpacity style={styles.option} onPress={onDocument}>
                <View style={styles.iconCircle}>
                  <Icon name="document-text-outline" size={28} color="#666" />
                </View>
                <Text style={styles.optionText}>Document</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity style={styles.option} onPress={onCamera}>
                <View style={styles.iconCircle}>
                  <Icon name="camera-outline" size={28} color="#666" />
                </View>
                <Text style={styles.optionText}>Camera</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity style={styles.option} onPress={onGallery}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons name="image-multiple-outline" size={28} color="#666" />
                </View>
                <Text style={styles.optionText}>Photos & Videos</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default AttachmentMenu;