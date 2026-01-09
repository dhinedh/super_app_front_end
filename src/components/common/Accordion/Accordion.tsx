import React from 'react';
import {SafeAreaView, Pressable} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import AccordionItem from './AccordionItem';
import {Text} from 'react-native-gesture-handler';

import Icon from 'react-native-vector-icons/Ionicons';
import AccordionStyles from './AccordionStyles';

type AccordionProps = {
  title: string;
  children: React.ReactNode;
};

type ChevronIconProps = {
  isOpen: SharedValue<boolean>;
};

// Animated Chevron component (Rotates 180 degrees when clicked)

const ChevronIcon = ({isOpen}: ChevronIconProps) => {
  const progress = useDerivedValue(() =>
    withTiming(isOpen.value ? 1 : 0, {duration: 300}),
  );

  const iconStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      progress.value,
      [0, 1],
      [0, -180],
      Extrapolation.CLAMP,
    );
    return {
      transform: [{rotate: `${rotation}deg`}],
    };
  });

  return (
    <Animated.View style={iconStyle}>
      <Icon name="chevron-down-outline" size={20} />
    </Animated.View>
  );
};

const Accordion = ({title, children}: AccordionProps) => {
  const isOpen = useSharedValue(true);
  const onPress = () => {
    isOpen.value = !isOpen.value;
  };

  return (
    <SafeAreaView style={AccordionStyles.container}>
      <Pressable style={AccordionStyles.titleContainer} onPress={onPress}>
        <Text style={AccordionStyles.title}>{title}</Text>
        <ChevronIcon isOpen={isOpen} />
      </Pressable>
      <AccordionItem isExpanded={isOpen} viewKey="Accordion">
        {children}
      </AccordionItem>
    </SafeAreaView>
  );
};

export default Accordion;
