import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {PrimaryButton} from '../../../common/Buttons/PrimaryButton';
import {useNavigation} from '@react-navigation/native';

const RateOrderScreen = () => {
  const [rating, setRating] = useState(4); // pre-filled as 4/5
  const [review, setReview] = useState('');

  const handleRatingPress = (value: number) => {
    setRating(value);
  };

  const handleSubmit = () => {};
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>Rate Your Order Experience</Text>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map(star => (
            <TouchableOpacity
              key={star}
              onPress={() => handleRatingPress(star)}>
              <Icon
                name={star <= rating ? 'star' : 'star-outline'}
                size={32}
                color="#555"
                style={styles.star}
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Write a Review (Optional)</Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder="Enter the description"
          value={review}
          onChangeText={setReview}
        />
      </View>

      <PrimaryButton
        buttonText="Submit"
        onPress={() => {
          handleSubmit();
          navigation.goBack();
        }}
      />
    </View>
  );
};

export default RateOrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
    gap: 36,
    backgroundColor: '#fff',
  },
  label: {
    paddingVertical: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 8,
    alignSelf: 'center',
    paddingBottom: 24,
  },
  star: {
    marginRight: 8,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 4,
    minHeight: 120,
    padding: 12,
    textAlignVertical: 'top',
    marginHorizontal: 16,
  },
});
