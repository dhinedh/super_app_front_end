// src/components/Auth/WelcomeScreenStyles.ts
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B4332',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 36,
  },
  carouselContainer: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  carouselItem: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F9F9F9',
    padding: 10,
    
  },
  carouselImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
  },
  description: {
    fontSize: 13,               // reduced
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
});