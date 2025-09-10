import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, Avatar, Button } from 'react-native-paper';
import { mockFamilyMembers, mockMedicalRecords } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function PatientHistory() {
  const { t } = useLanguage();

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.patientHistory}</Title>
      </View>

      {mockFamilyMembers.map((patient) => (
        <Card key={patient.id} style={styles.patientCard}>
          <Card.Content>
            <View style={styles.patientHeader}>
              <Avatar.Image
                size={60}
                source={{ uri: patient.photo }}
              />
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{patient.name}</Text>
                <Text style={styles.patientAge}>Age: {patient.age} years</Text>
                <Text style={styles.lastVisit}>Last visit: Jan 15, 2024</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Recent Records</Text>
            {mockMedicalRecords.slice(0, 2).map((record) => (
              <View key={record.id} style={styles.recordItem}>
                <Text style={styles.recordDate}>{record.date}</Text>
                <Text style={styles.recordDiagnosis}>{record.diagnosis}</Text>
                <Text style={styles.recordPrescription}>{record.prescription}</Text>
              </View>
            ))}

            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                compact
                style={styles.actionButton}
              >
                View Full History
              </Button>
              <Button
                mode="contained"
                compact
                style={styles.actionButton}
              >
                Add Record
              </Button>
            </View>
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
    color: '#4CAF50',
    textAlign: 'center',
  },
  patientCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  patientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  patientInfo: {
    marginLeft: 15,
    flex: 1,
  },
  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  patientAge: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  lastVisit: {
    fontSize: 14,
    color: '#4CAF50',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  recordItem: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  recordDate: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  recordDiagnosis: {
    fontSize: 14,
    marginTop: 2,
  },
  recordPrescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  actionButton: {
    flex: 0.45,
  },
});