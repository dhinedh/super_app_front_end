import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './DistanceSliderStyles';

interface DistanceSliderProps {
  value: number;
  onChange: (value: number) => void;
  max: number;
}

const DistanceSlider = ({ value, onChange, max }: DistanceSliderProps) => {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.label}>Distance Preference</Text>
        <Text style={styles.value}>{value} KM</Text>
      </View>
      <View style={styles.sliderContainer}>
        <View style={styles.customSlider}>
          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: `${(value / max) * 100}%` }]} />
          </View>
          <View style={styles.sliderControls}>
            <TouchableOpacity
              style={styles.sliderButton}
              onPress={() => onChange(Math.max(1, value - 1))}
            >
              <Text style={styles.sliderButtonText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.sliderButton}
              onPress={() => onChange(Math.min(max, value + 1))}
            >
              <Text style={styles.sliderButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default DistanceSlider;