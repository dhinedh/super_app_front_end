import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Accordion from '../../common/Accordion/Accordion';
import {useProduct} from '../../../context/ProductContext';

const AccordionSection = () => {
  const product = useProduct();
  if (!product) return null;

  return (
    <View style={styles.container}>
      {/* Product Details Accordion */}
      <Accordion title="Product Details">
        <View style={styles.accordionContainer}>
          <View>
            <Text style={styles.accordionSubtitleText}>Description</Text>
            <Text>{product.description}</Text>
          </View>
        </View>
      </Accordion>
      {/* Product Details Accordion */}
      <Accordion title="Uses & Directions">
        <View style={styles.accordionContainer}>
          <View>
            <Text style={styles.accordionSubtitleText}>Uses</Text>
            {product.uses.map((item, index) => (
              <View
                key={`direction-${index}`}
                style={styles.bulletRowContainer}>
                <Text style={styles.bulletIcon}>{'\u2022'}</Text>
                <Text style={styles.accordionBodyText}>{item}</Text>
              </View>
            ))}
          </View>
          <View>
            <Text style={styles.accordionSubtitleText}>Directions for use</Text>
            {product.directions.map((item, index) => (
              <View
                key={`direction-${index}`}
                style={styles.bulletRowContainer}>
                <Text style={styles.bulletIcon}>{'\u2022'}</Text>
                <Text style={styles.accordionBodyText}>{item}</Text>
              </View>
            ))}
          </View>
          <View>
            <Text style={styles.accordionSubtitleText}>Safety Information</Text>
            {product.safetyInfo.map((item, index) => (
              <View key={`safety-${index}`} style={styles.bulletRowContainer}>
                <Text style={styles.bulletIcon}>{'\u2022'}</Text>
                <Text style={styles.accordionBodyText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </Accordion>
    </View>
  );
};

export default AccordionSection;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  accordionContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    width: '100%',
    gap: 16,
  },
  accordionSubtitleText: {
    fontSize: 15,
    paddingBottom: 4,
    fontWeight: 'bold',
  },

  accordionBodyText: {
    fontSize: 14,
    textAlign: 'left',
  },

  bulletRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  bulletIcon: {
    fontSize: 18,
    marginRight: 4,
  },
});
