import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Button, Card } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { User, Stethoscope, Pill } from 'lucide-react-native';

export default function RoleSelection() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleRoleSelect = (role: 'patient' | 'doctor' | 'pharmacist') => {
    router.push(`/auth/${role}`);
  };

  return (
    <View style={styles.container}>
      <LanguageSwitcher />
      
      <Title style={styles.title}>{t.welcome}</Title>
      <Title style={styles.subtitle}>{t.selectRole}</Title>

      <View style={styles.roleContainer}>
        <Card style={styles.roleCard} onPress={() => handleRoleSelect('patient')}>
          <Card.Content style={styles.cardContent}>
            <User size={48} color="#2196F3" />
            <Title style={styles.roleTitle}>{t.patient}</Title>
          </Card.Content>
        </Card>

        <Card style={styles.roleCard} onPress={() => handleRoleSelect('doctor')}>
          <Card.Content style={styles.cardContent}>
            <Stethoscope size={48} color="#4CAF50" />
            <Title style={styles.roleTitle}>{t.doctor}</Title>
          </Card.Content>
        </Card>

        <Card style={styles.roleCard} onPress={() => handleRoleSelect('pharmacist')}>
          <Card.Content style={styles.cardContent}>
            <Pill size={48} color="#FF9800" />
            <Title style={styles.roleTitle}>{t.pharmacist}</Title>
          </Card.Content>
        </Card>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    marginBottom: 40,
    textAlign: 'center',
    color: '#666',
  },
  roleContainer: {
    width: '100%',
    gap: 20,
  },
  roleCard: {
    backgroundColor: 'white',
    elevation: 4,
    borderRadius: 12,
  },
  cardContent: {
    alignItems: 'center',
    padding: 30,
  },
  roleTitle: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: '600',
  },
});