import React, {useState} from 'react';
import {StyleSheet, Text, View, Pressable} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnUI,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/Ionicons';

const ITEM_HEIGHT = 52;

type LargeDropdownProps = {
  placeholderText: string;
  items: string[];
  onSelect?: (value: string) => void;
};

export const LargeDropdown = ({
  placeholderText,
  items,
  onSelect,
}: LargeDropdownProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const dropdownHeight = useSharedValue(0);

  const dropdownStyle = useAnimatedStyle(() => ({
    height: withTiming(dropdownHeight.value, {
      duration: 250,
      easing: Easing.out(Easing.ease),
    }),
    opacity: withTiming(open ? 1 : 0, {duration: 200}),
  }));

  const toggleDropdown = () => {
    setOpen(prev => {
      const toValue = prev ? 0 : items.length * ITEM_HEIGHT;
      runOnUI(() => {
        dropdownHeight.value = withTiming(toValue, {
          duration: 250,
          easing: Easing.out(Easing.ease),
        });
      })();
      return !prev;
    });
  };

  const handleSelect = (item: string) => {
    setSelected(item);
    onSelect?.(item);
    setOpen(false);
    runOnUI(() => {
      dropdownHeight.value = withTiming(0);
    })();
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.dropdown} onPress={toggleDropdown}>
        <Text style={styles.placeholderText}>
          {selected || placeholderText}
        </Text>
        <Icon name="caret-down-outline" size={16} />
      </Pressable>

      {/** Overlay container */}
      <Animated.View style={[styles.overlayContainer, dropdownStyle]}>
        {items.map((item, index) => (
          <Pressable
            key={index}
            style={styles.item}
            onPress={() => handleSelect(item)}>
            <Text style={styles.itemText}>{item}</Text>
          </Pressable>
        ))}
      </Animated.View>
    </View>
  );
};

export default LargeDropdown;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 8,
    zIndex: 10,
    position: 'relative',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#ccc', // Move border here for inner border
    borderRadius: 8,
    backgroundColor: '#fff',
  },

  placeholderText: {
    fontSize: 14,
    color: '#333',
  },

  overlayContainer: {
    position: 'absolute',
    top: 44,
    left: 0,
    right: 0,
    width: '100.25%',
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#fff',
    zIndex: 1000,
    overflow: 'hidden',
    borderRadius: 8,
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  itemText: {
    color: '#000',
  },
});
