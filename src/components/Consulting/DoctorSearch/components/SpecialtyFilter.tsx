import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { styles } from './SpecialtyFilterStyles';

interface SpecialtyFilterProps {
  specialties: string[];
  selectedSpecialties: string[];
  onSpecialtyToggle: (specialty: string) => void;
  onClearAll: () => void;
  onApply: () => void;
}

const SpecialtyFilter: React.FC<SpecialtyFilterProps> = ({
  specialties,
  selectedSpecialties,
  onSpecialtyToggle,
  onClearAll,
  onApply,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Filter by Specialty</Text>
        <TouchableOpacity onPress={onClearAll}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.specialtyList} showsVerticalScrollIndicator={false}>
        {specialties.map(specialty => (
          <TouchableOpacity
            key={specialty}
            style={[
              styles.specialtyItem,
              selectedSpecialties.includes(specialty) && styles.specialtyItemActive,
            ]}
            onPress={() => onSpecialtyToggle(specialty)}
          >
            <Text
              style={[
                styles.specialtyText,
                selectedSpecialties.includes(specialty) && styles.specialtyTextActive,
              ]}
            >
              {specialty}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.applyButton} onPress={onApply}>
        <Text style={styles.applyText}>Apply Filters</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SpecialtyFilter;