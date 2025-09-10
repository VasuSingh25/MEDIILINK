import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, TextInput, Button, Chip } from 'react-native-paper';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import Toast from 'react-native-toast-message';

export default function CreatePrescription() {
  const [patientName, setPatientName] = useState('');
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);
  const [notes, setNotes] = useState('');
  const { t } = useLanguage();

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', duration: '' }]);
  };

  const updateMedicine = (index: number, field: string, value: string) => {
    const updatedMedicines = [...medicines];
    updatedMedicines[index] = { ...updatedMedicines[index], [field]: value };
    setMedicines(updatedMedicines);
  };

  const removeMedicine = (index: number) => {
    if (medicines.length > 1) {
      const updatedMedicines = medicines.filter((_, i) => i !== index);
      setMedicines(updatedMedicines);
    }
  };

  const savePrescription = () => {
    if (patientName && medicines.every(med => med.name && med.dosage)) {
      Toast.show({
        type: 'success',
        text1: 'Prescription Created!',
        text2: `Prescription for ${patientName} has been saved`,
      });
      setPatientName('');
      setMedicines([{ name: '', dosage: '', duration: '' }]);
      setNotes('');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Incomplete Information',
        text2: 'Please fill in all required fields',
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.createPrescription}</Title>
      </View>

      <Card style={styles.formCard}>
        <Card.Content>
          <TextInput
            label="Patient Name"
            value={patientName}
            onChangeText={setPatientName}
            mode="outlined"
            style={styles.input}
          />

          <Text style={styles.sectionTitle}>Medicines</Text>
          {medicines.map((medicine, index) => (
            <Card key={index} style={styles.medicineCard}>
              <Card.Content>
                <TextInput
                  label="Medicine Name"
                  value={medicine.name}
                  onChangeText={(value) => updateMedicine(index, 'name', value)}
                  mode="outlined"
                  style={styles.medicineInput}
                />
                <TextInput
                  label="Dosage (e.g., 500mg)"
                  value={medicine.dosage}
                  onChangeText={(value) => updateMedicine(index, 'dosage', value)}
                  mode="outlined"
                  style={styles.medicineInput}
                />
                <TextInput
                  label="Duration (e.g., 7 days)"
                  value={medicine.duration}
                  onChangeText={(value) => updateMedicine(index, 'duration', value)}
                  mode="outlined"
                  style={styles.medicineInput}
                />
                {medicines.length > 1 && (
                  <Button
                    mode="outlined"
                    onPress={() => removeMedicine(index)}
                    compact
                    style={styles.removeButton}
                  >
                    Remove
                  </Button>
                )}
              </Card.Content>
            </Card>
          ))}

          <Button
            mode="outlined"
            onPress={addMedicine}
            style={styles.addButton}
          >
            Add Another Medicine
          </Button>

          <TextInput
            label="Additional Notes"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            mode="outlined"
            style={styles.input}
          />

          <Text style={styles.sectionTitle}>Digital Signature</Text>
          <Card style={styles.signatureCard}>
            <Card.Content style={styles.signatureArea}>
              <Text style={styles.signatureText}>Dr. Smith</Text>
              <Text style={styles.signatureSubtext}>Digital Signature</Text>
            </Card.Content>
          </Card>

          <Button
            mode="contained"
            onPress={savePrescription}
            style={styles.saveButton}
            buttonColor="#4CAF50"
          >
            {t.save} Prescription
          </Button>
        </Card.Content>
      </Card>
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
  formCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
    marginBottom: 100,
  },
  input: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 15,
  },
  medicineCard: {
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
  },
  medicineInput: {
    marginBottom: 10,
  },
  removeButton: {
    alignSelf: 'flex-start',
  },
  addButton: {
    marginVertical: 10,
  },
  signatureCard: {
    backgroundColor: '#f0f8ff',
    marginBottom: 20,
  },
  signatureArea: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  signatureText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  signatureSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  saveButton: {
    paddingVertical: 5,
  },
});