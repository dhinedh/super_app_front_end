import {useNavigation} from '@react-navigation/native';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const BackButton = () => {
  let navigation:any;
  try {
    navigation = useNavigation();
    console.log('✅ useNavigation() resolved:', navigation);
  } catch (err) {
    console.warn('❌ useNavigation() failed:', err);
  }
  return (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      style={styles.buttonContainer}>
      <View style={styles.button}>
        <Icon name="arrow-back-outline" size={14}></Icon>
      </View>
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  buttonContainer: {
    paddingLeft: 12,
    paddingBottom: 12,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
});
