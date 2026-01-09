import {Pressable} from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import ButtonStyles from './ButtonStyles';
import {Text} from 'react-native-gesture-handler';

interface SecondaryButtonProps {
  buttonText: string;
  onPress?: () => void;
}

const DURATION = 200;

export const SecondaryButton = ({
  buttonText,
  onPress = () => {},
}: SecondaryButtonProps) => {
  const transition = useSharedValue(0);
  const isActive = useSharedValue(false);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      transition.value,
      [0, 1],
      ['#fff', '#eee'],
    ),

    transform: [
      {
        scale: interpolate(transition.value, [0, 1], [1, 0.95]),
      },
    ],
  }));

  return (
    <Pressable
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
        style={[ButtonStyles.secondaryButtonContainer, animatedStyle]}>
        <Text style={ButtonStyles.secondaryText}>{buttonText}</Text>
      </Animated.View>
    </Pressable>
  );
};
