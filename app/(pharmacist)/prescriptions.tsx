import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, Button, Chip } from 'react-native-paper';
import { mockPrescriptions } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Prescription } from '@/types';
import Toast from 'react-native-toast-message';

export default function PrescriptionManagement() {
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions);
  const { t } = useLanguage();

  const updateStatus = (id: string, newStatus: 'pending' | 'fulfilled' | 'rejected') => {
    setPrescriptions(prev => 
      prev.map(p => p.id === id ? { ...p, status: newStatus } : p)
    );
    Toast.show({
      type: 'success',
      text1: 'Status Updated',
      text2: `Prescription status changed to ${newStatus}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#FF9800';
      case 'fulfilled': return '#4CAF50';
      case 'rejected': return '#F44336';
      default: return '#666';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.prescriptions}</Title>
      </View>

      {prescriptions.map((prescription) => (
        <Card key={prescription.id} style={styles.prescriptionCard}>
          <Card.Content>
            <View style={styles.prescriptionHeader}>
              <View>
                <Text style={styles.patientName}>{prescription.patientName}</Text>
                <Text style={styles.doctorName}>by {prescription.doctorName}</Text>
                <Text style={styles.date}>{prescription.date}</Text>
              </View>
              <Chip
                mode="flat"
                style={[styles.statusChip, { backgroundColor: getStatusColor(prescription.status) + '20' }]}
                textStyle={{ color: getStatusColor(prescription.status) }}
              >
                {prescription.status}
              </Chip>
            </View>

            <Text style={styles.medicinesTitle}>Medicines:</Text>
            {prescription.medicines.map((medicine, index) => (
              <View key={index} style={styles.medicineItem}>
                <Text style={styles.medicineName}>{medicine.name}</Text>
                <Text style={styles.medicineDetails}>
                  {medicine.dosage} - {medicine.duration}
                </Text>
              </View>
            ))}

            {prescription.status === 'pending' && (
              <View style={styles.actionButtons}>
                <Button
                  mode="contained"
                  onPress={() => updateStatus(prescription.id, 'fulfilled')}
                  style={[styles.actionButton, styles.fulfillButton]}
                  compact
                >
                  Fulfill
                </Button>
                <Button
                  mode="outlined"
                  onPress={() => updateStatus(prescription.id, 'rejected')}
                  style={styles.actionButton}
                  compact
                >
                  Reject
                </Button>
              </View>
            )}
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
    color: '#FF9800',
    textAlign: 'center',
  },
  prescriptionCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  prescriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  doctorName: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  statusChip: {
    marginTop: 5,
  },
  medicinesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  medicineItem: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    marginBottom: 5,
    borderRadius: 8,
  },
  medicineName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  medicineDetails: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  actionButton: {
    minWidth: 100,
  },
  fulfillButton: {
    backgroundColor: '#4CAF50',
  },
});