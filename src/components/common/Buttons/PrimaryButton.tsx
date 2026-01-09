import {Pressable, StyleProp, ViewStyle} from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import ButtonStyles from './ButtonStyles';
import {Text} from 'react-native-gesture-handler';

const DURATION = 200;

interface PrimaryButtonProps {
  buttonText: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const PrimaryButton = ({
  buttonText,
  onPress = () => {},
  disabled = false,
  style,
}: PrimaryButtonProps) => {
  const transition = useSharedValue(0);
  const isActive = useSharedValue(false);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      transition.value,
      [0, 1],
      ['#222222', 'black'],
    ),

    transform: [
      {
        scale: interpolate(transition.value, [0, 1], [1, 0.95]),
      },
    ],
    opacity: disabled ? 0.4 : 1,
  }));

  return (
    <Pressable
      style={style}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        isActive.value = true;
        transition.value = withSpring(1, {duration: DURATION}, () => {
          if (!isActive.value) {
            transition.value = withSpring(0, {duration: DURATION});
          }
        });
      }}
      onPressOut={() => {
        transition.value = withSpring(0, {duration: DURATION});
      }}>
      <Animated.View
        style={[ButtonStyles.primaryButtonContainer, animatedStyle]}>
        <Text style={ButtonStyles.primaryText}>{buttonText}</Text>
      </Animated.View>
    </Pressable>
  );
};
