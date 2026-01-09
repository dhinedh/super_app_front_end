import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import VideoPlaceholder from './VideoPlaceholder';
import VideoCallControls from './VideoCallControls';
import { styles } from './VideoCallScreenStyles';

const VideoCallScreen = ({ navigation }: any) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const handleEndCall = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>

      <View style={styles.videoContainer}>
        <VideoPlaceholder large />
      </View>

      <View style={styles.smallVideoContainer}>
        <VideoPlaceholder />
      </View>

      <VideoCallControls
        isMuted={isMuted}
        isSpeakerOn={isSpeakerOn}
        isVideoOn={isVideoOn}
        onToggleMute={() => setIsMuted(!isMuted)}
        onToggleSpeaker={() => setIsSpeakerOn(!isSpeakerOn)}
        onToggleVideo={() => setIsVideoOn(!isVideoOn)}
        onEndCall={handleEndCall}
      />
    </View>
  );
};

export default VideoCallScreen;