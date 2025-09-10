import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { setLanguage } from '@/store/languageSlice';
import { useLanguage } from '@/hooks/useLanguage';

export const LanguageSwitcher = () => {
 const { currentLanguage } = useLanguage();

const dispatch = useDispatch();
const toggleLanguage = () => {
  // Only dispatch if language actually changes
  const newLang = currentLanguage === 'en' ? 'hi' : 'en';
  if (newLang !== currentLanguage) {
    dispatch(setLanguage(newLang));
  }
};


  return (
    <View style={styles.container}>
      <Button
        mode="outlined"
        onPress={toggleLanguage}
        compact
        style={styles.button}
      >
        {currentLanguage === 'en' ? 'हिंदी' : 'English'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1000,
  },
  button: {
    minWidth: 80,
  },
});