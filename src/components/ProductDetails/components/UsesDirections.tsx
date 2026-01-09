import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface UsesDirectionsProps {
  origin: string;
  manufacturer: string;
}

const UsesDirections = ({origin, manufacturer}: UsesDirectionsProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.container}>
      {/* Accordion Header */}
      <TouchableOpacity
        style={styles.accordion}
        onPress={() => setExpanded(!expanded)}>
        <View style={styles.accordionHeader}>
          <Text style={styles.accordionIcon}>⋯</Text>
          <Text style={styles.accordionTitle}>Uses & Directions</Text>
        </View>
        <Text style={styles.accordionArrow}>{expanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {/* Accordion Content */}
      {expanded && (
        <View style={styles.accordionContent}>
          <Text style={styles.sectionTitle}>Country of Origin</Text>
          <Text style={styles.sectionValue}>{origin}</Text>

          <Text style={styles.sectionTitle}>Manufacturer/ Marketer Address</Text>
          <Text style={styles.sectionValue}>{manufacturer}</Text>

          <Text style={styles.usesTitle}>Uses</Text>
          <Text style={styles.bulletPoint}>
            • Lorem ipsum formulation to dissolve kidney stones
          </Text>
          <Text style={styles.bulletPoint}>• Supports urinary tract health</Text>
          <Text style={styles.bulletPoint}>
            • Prevents recurrence of kidney stones
          </Text>
          <Text style={styles.bulletPoint}>
            • Provides relief from symptoms associated with kidney stones
          </Text>
          <Text style={styles.bulletPoint}>
            • Contains antimicrobial properties
          </Text>

          <Text style={styles.usesTitle}>Directions for use</Text>
          <Text style={styles.bulletPoint}>
            • Take 2 tablets twice a day after meals
          </Text>
          <Text style={styles.bulletPoint}>
            • Drink 1-2 glasses of water or as prescribed by physician throughout
            the day to support the flushing of urinary calculus
          </Text>

          <Text style={styles.usesTitle}>Safety Information</Text>
          <Text style={styles.bulletPoint}>
            • It is not recommended for use in pregnant or lactating women
          </Text>
          <Text style={styles.bulletPoint}>• Keep out of reach of children</Text>
          <Text style={styles.bulletPoint}>
            • Store in a cool and dry place, away from direct sunlight
          </Text>
        </View>
      )}

      {/* Product Details Accordion */}
      <TouchableOpacity style={styles.accordion}>
        <View style={styles.accordionHeader}>
          <Text style={styles.accordionIcon}>🛍️</Text>
          <Text style={styles.accordionTitle}>Product Details</Text>
        </View>
        <Text style={styles.accordionArrow}>▼</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  accordion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accordionIcon: {
    fontSize: 20,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  accordionArrow: {
    fontSize: 12,
    color: '#666666',
  },
  accordionContent: {
    paddingHorizontal: 32,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
    marginTop: 12,
  },
  sectionValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  usesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginTop: 16,
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 13,
    color: '#333333',
    lineHeight: 20,
    marginBottom: 4,
  },
});

export default UsesDirections;