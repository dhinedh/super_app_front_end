import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './VideoCallControlsStyles';

interface VideoCallControlsProps {
  isMuted: boolean;
  isSpeakerOn: boolean;
  isVideoOn: boolean;
  onToggleMute: () => void;
  onToggleSpeaker: () => void;
  onToggleVideo: () => void;
  onEndCall: () => void;
}

const VideoCallControls = ({
  isMuted,
  isSpeakerOn,
  isVideoOn,
  onToggleMute,
  onToggleSpeaker,
  onToggleVideo,
  onEndCall,
}: VideoCallControlsProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.controlsRow}>
        <TouchableOpacity style={styles.controlButton} onPress={onToggleMute}>
          <Icon name={isMuted ? 'mic-off' : 'mic'} size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={onToggleSpeaker}>
          <Icon name={isSpeakerOn ? 'volume-high' : 'volume-mute'} size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={onToggleVideo}>
          <MaterialCommunityIcons name={isVideoOn ? 'video' : 'video-off'} size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <MaterialCommunityIcons name="rotate-3d-variant" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.endCallButton} onPress={onEndCall}>
          <Icon name="call" size={24} color="#fff" />
          <Text style={styles.endCallText}>Leave</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VideoCallControls;