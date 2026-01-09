import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './AgeRangeSliderStyles';

interface AgeRangeSliderProps {
  min: number;
  max: number;
  setMin: (value: number) => void;
  setMax: (value: number) => void;
}

const AgeRangeSlider = ({ min, max, setMin, setMax }: AgeRangeSliderProps) => {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.label}>Age Preference</Text>
        <Text style={styles.value}>{min} - {max} Years</Text>
      </View>
      <View style={styles.rangeControls}>
        <View style={styles.rangeControl}>
          <Text style={styles.rangeLabel}>Min:</Text>
          <TouchableOpacity
            style={styles.rangeButton}
            onPress={() => setMin(Math.max(18, min - 5))}
          >
            <Text style={styles.rangeButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.rangeValue}>{min}</Text>
          <TouchableOpacity
            style={styles.rangeButton}
            onPress={() => setMin(Math.min(max - 1, min + 5))}
          >
            <Text style={styles.rangeButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.rangeControl}>
          <Text style={styles.rangeLabel}>Max:</Text>
          <TouchableOpacity
            style={styles.rangeButton}
            onPress={() => setMax(Math.max(min + 1, max - 5))}
          >
            <Text style={styles.rangeButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.rangeValue}>{max}</Text>
          <TouchableOpacity
            style={styles.rangeButton}
            onPress={() => setMax(Math.min(80, max + 5))}
          >
            <Text style={styles.rangeButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.sliderTrack}>
        <View
          style={[
            styles.sliderFill,
            {
              marginLeft: `${(min / 80) * 100}%`,
              width: `${((max - min) / 80) * 100}%`,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default AgeRangeSlider;