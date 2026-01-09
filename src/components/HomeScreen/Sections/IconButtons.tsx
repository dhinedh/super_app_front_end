import React from 'react';
import {Dimensions, StyleSheet, TouchableOpacity, View} from 'react-native';
import {Text} from 'react-native-gesture-handler';
import FontAwesome6Icon from 'react-native-vector-icons/FontAwesome6';
import EntypoIcons from 'react-native-vector-icons/Entypo';

type IconButtonProps = {
  buttonText: string;
  buttonIconName: string;
  backgroundColor?: string;
  onPress?: () => void;
  iconType?: 'entypo' | 'fontawesome6'; // Allows switching between icon packs
};

const NUM_COLUMNS = 3;
const ICON_BUTTON_SIZE = Dimensions.get('window').width / NUM_COLUMNS - 16;

export const IconButtons = ({
  buttonText = '',
  buttonIconName = '',
  onPress = () => {},
  backgroundColor = '#888',
  iconType = 'fontawesome6',
}: IconButtonProps) => {
  // Creates simple support for different icons from different packs
  const ChooseIconType = () => {
    if (iconType == 'entypo') {
      return <EntypoIcons name={buttonIconName} color={'black'} size={16} />;
    } else {
      return (
        <FontAwesome6Icon name={buttonIconName} color={'black'} size={16} />
      );
    }
  };

  return (
    <TouchableOpacity onPress={onPress} style={styles.buttonWrapper}>
      <View style={{backgroundColor}}>
        <View style={styles.row}>
          <View style={styles.iconWrapper}>
            <ChooseIconType />
          </View>
          <Text style={styles.text} numberOfLines={2}>
            {buttonText}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonWrapper: {
    margin: 4,
    alignItems: 'center',
  },

  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 8,
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE / 2,
  },

  text: {
    color: 'white',
    fontSize: 10,
    flexShrink: 1,
    flexWrap: 'wrap',
    textAlign: 'left',
  },

  iconWrapper: {
    backgroundColor: 'white',
    borderRadius: 100,
    padding: 8,
  },
});
