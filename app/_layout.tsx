import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { store } from '@/store';
import Toast from 'react-native-toast-message';

const theme = {
  colors: {
    primary: '#2196F3',
    secondary: '#4CAF50',
    tertiary: '#FF9800',
  },
};

export default function RootLayout() {
  useFrameworkReady();

  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={theme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="auth/patient" />
          <Stack.Screen name="auth/doctor" />
          <Stack.Screen name="auth/pharmacist" />
          <Stack.Screen name="(patient)" />
          <Stack.Screen name="(doctor)" />
          <Stack.Screen name="(pharmacist)" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
        <Toast />
      </PaperProvider>
    </ReduxProvider>
  );
}