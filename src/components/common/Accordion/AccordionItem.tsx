import React, {ReactNode} from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
  SharedValue,
} from 'react-native-reanimated';
import AccordionStyles from './AccordionStyles';

type AccordionItemProps = {
  isExpanded: SharedValue<boolean>;
  children: ReactNode;
  viewKey: string | number;
  style?: ViewStyle;
  duration?: number;
};

const AccordionItem = ({
  isExpanded,
  children,
  viewKey,
  style,
  duration = 500,
}: AccordionItemProps) => {
  const height = useSharedValue(0);

  const derivedHeight = useDerivedValue(() =>
    withTiming(height.value * Number(isExpanded.value), {
      duration,
    }),
  );

  const bodyStyle = useAnimatedStyle(() => ({
    height: derivedHeight.value,
  }));

  return (
    <Animated.View
      key={`accordionItem_${viewKey}`}
      style={[AccordionStyles.itemAnimatedView, bodyStyle, style]}>
      <View
        onLayout={e => {
          height.value = e.nativeEvent.layout.height;
        }}
        style={AccordionStyles.itemWrapper}>
        {children}
      </View>
    </Animated.View>
  );
};

export default AccordionItem;

const styles = StyleSheet.create({});
