// src/components/Auth/components/WelcomeButtonsStyles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 24,
    marginTop: 10,
    marginBottom: 30,
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  loginText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B4332',
  },
  signupButton: {
    flex: 1,
    backgroundColor: '#1B4332',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  signupText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});