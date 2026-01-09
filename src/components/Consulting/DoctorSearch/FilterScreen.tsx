import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './FilterScreenStyles';

interface FilterScreenProps {
  navigation: any;
}

const FilterScreen: React.FC<FilterScreenProps> = ({ navigation }) => {
  const [distance, setDistance] = useState(13);
  const [minAge, setMinAge] = useState(40);
  const [maxAge, setMaxAge] = useState(45);
  const [experience, setExperience] = useState(10);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filter</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.locationRow}>
          <Text style={styles.label}>My Location</Text>
          <View style={styles.locationValue}>
            <Text style={styles.locationText}>Los Angeles, California</Text>
            <Icon name="chevron-forward" size={20} color="#999" />
          </View>
        </TouchableOpacity>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Distance Preference</Text>
            <Text style={styles.value}>{distance} KM</Text>
          </View>
          <View style={styles.sliderContainer}>
            <View style={styles.customSlider}>
              <View style={styles.sliderTrack}>
                <View
                  style={[styles.sliderFill, { width: `${(distance / 50) * 100}%` }]}
                />
              </View>
              <View style={styles.sliderControls}>
                <TouchableOpacity
                  style={styles.sliderButton}
                  onPress={() => setDistance(Math.max(1, distance - 1))}
                >
                  <Text style={styles.sliderButtonText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.sliderButton}
                  onPress={() => setDistance(Math.min(50, distance + 1))}
                >
                  <Text style={styles.sliderButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Age Preference</Text>
            <Text style={styles.value}>{minAge} - {maxAge} Years</Text>
          </View>
          <View style={styles.rangeControls}>
            <View style={styles.rangeControl}>
              <Text style={styles.rangeLabel}>Min:</Text>
              <TouchableOpacity
                style={styles.rangeButton}
                onPress={() => setMinAge(Math.max(18, minAge - 5))}
              >
                <Text style={styles.rangeButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.rangeValue}>{minAge}</Text>
              <TouchableOpacity
                style={styles.rangeButton}
                onPress={() => setMinAge(Math.min(maxAge - 1, minAge + 5))}
              >
                <Text style={styles.rangeButtonText}>+</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.rangeControl}>
              <Text style={styles.rangeLabel}>Max:</Text>
              <TouchableOpacity
                style={styles.rangeButton}
                onPress={() => setMaxAge(Math.max(minAge + 1, maxAge - 5))}
              >
                <Text style={styles.rangeButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.rangeValue}>{maxAge}</Text>
              <TouchableOpacity
                style={styles.rangeButton}
                onPress={() => setMaxAge(Math.min(80, maxAge + 5))}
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
                  marginLeft: `${(minAge / 80) * 100}%`,
                  width: `${((maxAge - minAge) / 80) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Years of Experience</Text>
            <Text style={styles.value}>{experience} Years</Text>
          </View>
          <View style={styles.sliderContainer}>
            <View style={styles.customSlider}>
              <View style={styles.sliderTrack}>
                <View
                  style={[styles.sliderFill, { width: `${(experience / 30) * 100}%` }]}
                />
              </View>
              <View style={styles.sliderControls}>
                <TouchableOpacity
                  style={styles.sliderButton}
                  onPress={() => setExperience(Math.max(1, experience - 1))}
                >
                  <Text style={styles.sliderButtonText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.sliderButton}
                  onPress={() => setExperience(Math.min(30, experience + 1))}
                >
                  <Text style={styles.sliderButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>
            What kind of services are you looking for?
          </Text>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownPlaceholder}>
              Select multiple Options
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>
            Are you looking for treatment to be?
          </Text>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownPlaceholder}>
              Select multiple Options
            </Text>
            <Icon name="chevron-down" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FilterScreen;