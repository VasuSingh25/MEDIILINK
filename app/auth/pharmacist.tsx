import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, TextInput, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { setUser } from '@/store/authSlice';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import Toast from 'react-native-toast-message';

export default function PharmacistAuth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useLanguage();

  const handleLogin = () => {
    if (email === 'pharmacist@medilink.com' && password === 'password') {
      dispatch(setUser({
        id: '3',
        name: 'Pharmacist Johnson',
        email: email,
        phone: '+1234567890',
        role: 'pharmacist'
      }));
      router.replace('/(pharmacist)');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Invalid credentials',
        text2: 'Please check your email and password',
      });
    }
  };

  return (
    <View style={styles.container}>
      <LanguageSwitcher />
      
      <Title style={styles.title}>{t.pharmacist} {t.login}</Title>

      <View style={styles.formContainer}>
        <TextInput
          label={t.enterEmail}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={styles.input}
          mode="outlined"
          autoCapitalize="none"
        />
        <TextInput
          label={t.enterPassword}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          mode="outlined"
        />
        <Button
          mode="contained"
          onPress={handleLogin}
          style={styles.button}
          disabled={!email || !password}
        >
          {t.login}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF9800',
    marginBottom: 40,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
    maxWidth: 300,
  },
  input: {
    marginBottom: 20,
  },
  button: {
    paddingVertical: 5,
  },
});