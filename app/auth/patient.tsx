import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, TextInput, Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { setUser } from '@/store/authSlice';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import Toast from 'react-native-toast-message';

export default function PatientAuth() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone');
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useLanguage();

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      setStep('otp');
      Toast.show({
        type: 'success',
        text1: t.otpSent,
        text2: 'OTP: 1234',
      });
    }
  };

  const handleVerifyOTP = () => {
    if (otp === '1234') {
      dispatch(setUser({
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: phone,
        role: 'patient'
      }));
      router.replace('/(patient)');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Invalid OTP',
        text2: 'Please try again',
      });
    }
  };

  return (
    <View style={styles.container}>
      <LanguageSwitcher />
      
      <Title style={styles.title}>{t.patient} {t.login}</Title>

      {step === 'phone' ? (
        <View style={styles.formContainer}>
          <TextInput
            label={t.enterPhone}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
            mode="outlined"
          />
          <Button
            mode="contained"
            onPress={handleSendOTP}
            style={styles.button}
            disabled={phone.length < 10}
          >
            Send OTP
          </Button>
        </View>
      ) : (
        <View style={styles.formContainer}>
          <Text style={styles.otpText}>Enter OTP sent to {phone}</Text>
          <TextInput
            label={t.enterOTP}
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
            style={styles.input}
            mode="outlined"
            maxLength={4}
          />
          <Button
            mode="contained"
            onPress={handleVerifyOTP}
            style={styles.button}
            disabled={otp.length !== 4}
          >
            {t.verifyOTP}
          </Button>
          <Button
            mode="text"
            onPress={() => setStep('phone')}
            style={styles.backButton}
          >
            Back to Phone
          </Button>
        </View>
      )}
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
    color: '#2196F3',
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
    marginBottom: 15,
    paddingVertical: 5,
  },
  backButton: {
    marginTop: 10,
  },
  otpText: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});