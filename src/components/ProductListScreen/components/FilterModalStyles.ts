import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '95%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  filterIcon: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIconText: {
    fontSize: 24,
    color: '#333333',
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    marginRight: 12,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
    color: '#1B4332',
  },
  locationTextContainer: {
    flex: 1,
  },
  locationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#666666',
    flex: 1,
  },
  changeButton: {
    fontSize: 14,
    color: '#1B4332',
    fontWeight: '600',
  },
  mainContent: {
    flexDirection: 'row',
    flex: 1,
  },
  leftColumn: {
    width: '35%',
    backgroundColor: '#F5F5F5',
  },
  categoryTab: {
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  activeCategoryTab: {
    borderLeftColor: '#1B4332',
    backgroundColor: '#FFFFFF',
  },
  categoryText: {
    fontSize: 13,
    color: '#666666',
    fontWeight: '500',
  },
  activeCategoryText: {
    color: '#1B4332',
    fontWeight: '600',
  },
  rightColumn: {
    width: '65%',
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 12,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: '#E8F5E9',
    borderColor: '#1B4332',
  },
  optionText: {
    fontSize: 13,
    color: '#333333',
  },
  selectedText: {
    color: '#1B4332',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  clearText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B4332',
  },
  showResultButton: {
    flex: 1,
    backgroundColor: '#1B4332',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  showResultText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});