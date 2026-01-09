import {StyleSheet} from 'react-native';

export const messageBubbleStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  patientContainer: {
    justifyContent: 'flex-end',
  },
  doctorContainer: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '75%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  patientBubble: {
    backgroundColor: '#2d5f4d',
    borderBottomRightRadius: 4,
  },
  doctorBubble: {
    backgroundColor: '#f0f0f0',
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  patientText: {
    color: '#fff',
  },
  doctorText: {
    color: '#333',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
  },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  deleteButton: {
    marginLeft: 8,
    padding: 4,
  },
});