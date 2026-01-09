import React from 'react';
import { View, Text, FlatList } from 'react-native';
import DoctorCard from '../../DoctorSearch/components/DoctorCard';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { ConsultingTabParamList } from '../../../../types/navigation';
import { styles } from './FeaturedDoctorsStyles';

interface Props {
  navigation: BottomTabNavigationProp<ConsultingTabParamList>;
}

const mockDoctors = [
  {
    id: '1',
    name: 'Dr. Charlie Dettman',
    specialty: 'Neurologist',
    distance: '2.5 miles away',
    price: '$43',
    qualifications: ['MD'],
    isFavorite: false,
  },
  {
    id: '2',
    name: 'Dr. Charlie Dettman',
    specialty: 'Neurologist',
    distance: '2.5 miles away',
    price: '$43',
    qualifications: ['MD'],
    isFavorite: false,
  },
];

const FeaturedDoctors = ({ navigation }: Props) => {
  const onPress = () => navigation.navigate('DoctorSearch');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Featured Healers</Text>
      <FlatList
        data={mockDoctors}
        renderItem={({ item }) => <DoctorCard doctor={item} onPress={onPress} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={i => i.id}
      />
    </View>
  );
};

export default FeaturedDoctors;