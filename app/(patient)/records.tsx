import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text } from 'react-native-paper';
import { mockMedicalRecords } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function MedicalRecords() {
  const { t } = useLanguage();

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.medicalRecords}</Title>
      </View>

      {mockMedicalRecords.map((record) => (
        <Card key={record.id} style={styles.recordCard}>
          <Card.Content>
            <View style={styles.recordHeader}>
              <Text style={styles.date}>{record.date}</Text>
              <Text style={styles.doctor}>{record.doctor}</Text>
            </View>
            <Text style={styles.diagnosis}>
              <Text style={styles.label}>Diagnosis: </Text>
              {record.diagnosis}
            </Text>
            <Text style={styles.prescription}>
              <Text style={styles.label}>Prescription: </Text>
              {record.prescription}
            </Text>
            <Text style={styles.notes}>
              <Text style={styles.label}>Notes: </Text>
              {record.notes}
            </Text>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    color: '#2196F3',
    textAlign: 'center',
  },
  recordCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  date: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  doctor: {
    fontSize: 16,
    color: '#4CAF50',
  },
  diagnosis: {
    marginBottom: 8,
    fontSize: 16,
  },
  prescription: {
    marginBottom: 8,
    fontSize: 16,
  },
  notes: {
    fontSize: 16,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
});