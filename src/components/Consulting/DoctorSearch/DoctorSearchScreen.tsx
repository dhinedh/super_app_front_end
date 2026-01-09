import React, {useState} from 'react';
import {ScrollView, SafeAreaView, Modal, View, TouchableOpacity, Text} from 'react-native';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import DoctorCard from './components/DoctorCard';
import SortOptions from './components/SortOptions';
import {styles} from './DoctorSearchStyles';

const DoctorSearchScreen = ({navigation}: any) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSortModal, setShowSortModal] = useState(false);
  const [selectedSort, setSelectedSort] = useState('distance');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'General', 'Mental Health', 'Dentist'];

  const mockDoctors = [
    {
      id: '1',
      name: 'Dr. Charlie Dettman',
      qualifications: 'MA, M.Ed, MHC-LP',
      specialty: 'Neurologist',
      category: 'General',
      distance: '2.5 miles away',
      distanceValue: 2.5,
      price: 'C$43',
      priceValue: 43,
      isFavorite: false,
      verified: true,
      address: "Lorem Ipsum Road, Doctor's Housing Colony, New York, NY 10013",
      ethnicity: 'French',
      experience: '08 Years',
      languages: 'English, French',
    },
    {
      id: '2',
      name: 'Dr. Sarah Johnson',
      qualifications: 'MD, PhD',
      specialty: 'Psychologist',
      category: 'Mental Health',
      distance: '3.2 miles away',
      distanceValue: 3.2,
      price: 'C$65',
      priceValue: 65,
      isFavorite: false,
      verified: true,
      address: "Medical Center, Downtown, New York, NY 10001",
      ethnicity: 'American',
      experience: '12 Years',
      languages: 'English, Spanish',
    },
    {
      id: '3',
      name: 'Dr. Michael Brown',
      qualifications: 'MBBS, MD',
      specialty: 'Dermatologist',
      category: 'General',
      distance: '1.8 miles away',
      distanceValue: 1.8,
      price: 'C$50',
      priceValue: 50,
      isFavorite: true,
      verified: true,
      address: "Skin Care Clinic, Uptown, New York, NY 10002",
      ethnicity: 'British',
      experience: '10 Years',
      languages: 'English',
    },
    {
      id: '4',
      name: 'Dr. Emily Wilson',
      qualifications: 'DDS',
      specialty: 'Dentist',
      category: 'Dentist',
      distance: '4.1 miles away',
      distanceValue: 4.1,
      price: 'C$55',
      priceValue: 55,
      isFavorite: false,
      verified: true,
      address: "Dental Care Center, Brooklyn, NY 10003",
      ethnicity: 'American',
      experience: '15 Years',
      languages: 'English',
    },
    {
      id: '5',
      name: 'Dr. James Anderson',
      qualifications: 'MD, Psychiatrist',
      specialty: 'Psychiatrist',
      category: 'Mental Health',
      distance: '2.9 miles away',
      distanceValue: 2.9,
      price: 'C$70',
      priceValue: 70,
      isFavorite: false,
      verified: true,
      address: "Mental Health Clinic, Manhattan, NY 10004",
      ethnicity: 'Canadian',
      experience: '20 Years',
      languages: 'English, French',
    },
    {
      id: '6',
      name: 'Dr. Lisa Martinez',
      qualifications: 'DDS, Orthodontist',
      specialty: 'Orthodontist',
      category: 'Dentist',
      distance: '3.5 miles away',
      distanceValue: 3.5,
      price: 'C$80',
      priceValue: 80,
      isFavorite: true,
      verified: true,
      address: "Smile Dental, Queens, NY 10005",
      ethnicity: 'Hispanic',
      experience: '18 Years',
      languages: 'English, Spanish',
    },
    {
      id: '7',
      name: 'Dr. Robert Taylor',
      qualifications: 'MD, General Practitioner',
      specialty: 'General Physician',
      category: 'General',
      distance: '1.2 miles away',
      distanceValue: 1.2,
      price: 'C$40',
      priceValue: 40,
      isFavorite: false,
      verified: true,
      address: "Family Health Center, Bronx, NY 10006",
      ethnicity: 'American',
      experience: '14 Years',
      languages: 'English',
    },
    {
      id: '8',
      name: 'Dr. Maria Garcia',
      qualifications: 'PsyD, Therapist',
      specialty: 'Clinical Psychologist',
      category: 'Mental Health',
      distance: '2.3 miles away',
      distanceValue: 2.3,
      price: 'C$60',
      priceValue: 60,
      isFavorite: false,
      verified: true,
      address: "Therapy Center, Staten Island, NY 10007",
      ethnicity: 'Hispanic',
      experience: '11 Years',
      languages: 'English, Spanish, Portuguese',
    },
  ];

  // Filter doctors by search query
  const filterBySearch = (doctors: typeof mockDoctors) => {
    if (!searchQuery.trim()) return doctors;
    
    const query = searchQuery.toLowerCase();
    return doctors.filter(doctor => 
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialty.toLowerCase().includes(query) ||
      doctor.qualifications.toLowerCase().includes(query) ||
      doctor.address.toLowerCase().includes(query)
    );
  };

  // Filter doctors by category
  const filterByCategory = (doctors: typeof mockDoctors) => {
    if (selectedCategory === 'All') return doctors;
    return doctors.filter(doctor => doctor.category === selectedCategory);
  };

  // Sort doctors
  const sortDoctors = (doctors: typeof mockDoctors) => {
    const sorted = [...doctors];
    
    switch (selectedSort) {
      case 'distance':
        return sorted.sort((a, b) => a.distanceValue - b.distanceValue);
      case 'price-low':
        return sorted.sort((a, b) => a.priceValue - b.priceValue);
      case 'price-high':
        return sorted.sort((a, b) => b.priceValue - a.priceValue);
      case 'rating':
        // If you have ratings, sort by rating here
        return sorted;
      case 'experience':
        return sorted.sort((a, b) => {
          const expA = parseInt(a.experience);
          const expB = parseInt(b.experience);
          return expB - expA;
        });
      default:
        return sorted;
    }
  };

  // Apply all filters
  const getFilteredDoctors = () => {
    let filtered = mockDoctors;
    filtered = filterBySearch(filtered);
    filtered = filterByCategory(filtered);
    filtered = sortDoctors(filtered);
    return filtered;
  };

  const filteredDoctors = getFilteredDoctors();

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onBackPress={() => navigation.goBack()}
        onFilterPress={() => navigation.navigate('Filter')}
      />
      <FilterPanel
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />
      
      <TouchableOpacity
        style={styles.sortButton}
        onPress={() => setShowSortModal(true)}>
        <View style={styles.sortButtonContent}>
          <Text style={styles.sortButtonText}>
            Sort by: {selectedSort === 'price-low' ? 'Price (Low to High)' : 
                     selectedSort === 'price-high' ? 'Price (High to Low)' : 
                     selectedSort}
          </Text>
        </View>
      </TouchableOpacity>

      <ScrollView style={styles.doctorList} showsVerticalScrollIndicator={false}>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <DoctorCard 
              key={doctor.id} 
              doctor={doctor}
              onPress={() => {
                console.log('Navigating to HealerProfile with doctor:', doctor.name);
                navigation.navigate('HealerProfile', { doctor });
              }}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {searchQuery ? 
                `No doctors found for "${searchQuery}"` : 
                `No doctors found in ${selectedCategory} category`
              }
            </Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={showSortModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSortModal(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSortModal(false)}>
          <View style={styles.modalContent}>
            <SortOptions
              {...({ selectedSort, onSortSelect: (sort: any) => {
                setSelectedSort(sort);
                setShowSortModal(false);
              } } as any)}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

export default DoctorSearchScreen;