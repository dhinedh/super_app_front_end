import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  section: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    color: '#666',
    fontWeight: '400',
  },
  value: {
    fontSize: 15,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  rangeControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rangeControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rangeLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  rangeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4a7c59',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rangeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  rangeValue: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
  sliderTrack: {
    height: 4,
    backgroundColor: '#d0d0d0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: '#4a7c59',
    borderRadius: 2,
  },
});