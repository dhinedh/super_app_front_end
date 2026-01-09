import React from 'react';
import { View, StyleSheet } from 'react-native';
import { PrimaryButton, SecondaryButton } from '../../../components/common/CustomButtons';

type ButtonSectionProps = {
  onBuyNow: () => void;
};

const ButtonSection = ({ onBuyNow }: ButtonSectionProps) => {
  return (
    <View style={styles.container}>
      <SecondaryButton buttonText="Add to Cart" />
      <PrimaryButton buttonText="Buy Now" onPress={onBuyNow} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default ButtonSection;
