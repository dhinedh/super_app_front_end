import React from 'react';
import {View} from 'react-native';
import {styles} from './PaginationDotsStyles';

interface PaginationDotsProps {
  currentIndex: number;
  total: number;
}

export default function PaginationDots({
  currentIndex,
  total,
}: PaginationDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({length: total}).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === currentIndex && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
}