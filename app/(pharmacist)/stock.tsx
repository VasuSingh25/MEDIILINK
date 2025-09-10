import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, Button, TextInput, Modal, Portal } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockMedicines } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Medicine } from '@/types';
import Toast from 'react-native-toast-message';
import { Plus, Package } from 'lucide-react-native';

export default function StockManagement() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    price: '',
    stock: '',
    description: ''
  });
  const { t } = useLanguage();

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    try {
      const storedMedicines = await AsyncStorage.getItem('medicines');
      if (storedMedicines) {
        setMedicines(JSON.parse(storedMedicines));
      } else {
        setMedicines(mockMedicines);
        await AsyncStorage.setItem('medicines', JSON.stringify(mockMedicines));
      }
    } catch (error) {
      console.error('Error loading medicines:', error);
      setMedicines(mockMedicines);
    }
  };

  const saveMedicines = async (newMedicines: Medicine[]) => {
    try {
      await AsyncStorage.setItem('medicines', JSON.stringify(newMedicines));
      setMedicines(newMedicines);
    } catch (error) {
      console.error('Error saving medicines:', error);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.company || !formData.price || !formData.stock) {
      Toast.show({
        type: 'error',
        text1: 'Incomplete Information',
        text2: 'Please fill in all required fields',
      });
      return;
    }

    const newMedicine: Medicine = {
      id: editingMedicine ? editingMedicine.id : Date.now().toString(),
      name: formData.name,
      company: formData.company,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      description: formData.description
    };

    let updatedMedicines;
    if (editingMedicine) {
      updatedMedicines = medicines.map(m => m.id === editingMedicine.id ? newMedicine : m);
    } else {
      updatedMedicines = [...medicines, newMedicine];
    }

    saveMedicines(updatedMedicines);
    setModalVisible(false);
    setEditingMedicine(null);
    setFormData({ name: '', company: '', price: '', stock: '', description: '' });
    
    Toast.show({
      type: 'success',
      text1: editingMedicine ? 'Medicine Updated' : 'Medicine Added',
      text2: 'Stock has been updated successfully',
    });
  };

  const editMedicine = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setFormData({
      name: medicine.name,
      company: medicine.company,
      price: medicine.price.toString(),
      stock: medicine.stock.toString(),
      description: medicine.description
    });
    setModalVisible(true);
  };

  const addNewMedicine = () => {
    setEditingMedicine(null);
    setFormData({ name: '', company: '', price: '', stock: '', description: '' });
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.stockManagement}</Title>
        <Button
          mode="contained"
          onPress={addNewMedicine}
          icon={() => <Plus size={16} color="white" />}
          buttonColor="#FF9800"
          compact
        >
          Add Medicine
        </Button>
      </View>

      <ScrollView style={styles.scrollView}>
        {medicines.map((medicine) => (
          <Card key={medicine.id} style={styles.medicineCard}>
            <Card.Content>
              <View style={styles.medicineHeader}>
                <View style={styles.medicineInfo}>
                  <Text style={styles.medicineName}>{medicine.name}</Text>
                  <Text style={styles.company}>{medicine.company}</Text>
                  <Text style={styles.description}>{medicine.description}</Text>
                </View>
                <Package 
                  size={24} 
                  color={medicine.stock < 20 ? '#F44336' : '#4CAF50'} 
                />
              </View>
              
              <View style={styles.medicineDetails}>
                <Text style={styles.price}>₹{medicine.price}</Text>
                <Text style={[
                  styles.stock,
                  medicine.stock < 20 ? styles.lowStock : styles.normalStock
                ]}>
                  Stock: {medicine.stock}
                </Text>
              </View>

              <Button
                mode="outlined"
                onPress={() => editMedicine(medicine)}
                style={styles.editButton}
                compact
              >
                {t.update}
              </Button>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modal}
        >
          <Title style={styles.modalTitle}>
            {editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
          </Title>
          
          <TextInput
            label="Medicine Name"
            value={formData.name}
            onChangeText={(value) => setFormData(prev => ({ ...prev, name: value }))}
            mode="outlined"
            style={styles.input}
          />
          
          <TextInput
            label="Company"
            value={formData.company}
            onChangeText={(value) => setFormData(prev => ({ ...prev, company: value }))}
            mode="outlined"
            style={styles.input}
          />
          
          <TextInput
            label="Price (₹)"
            value={formData.price}
            onChangeText={(value) => setFormData(prev => ({ ...prev, price: value }))}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
          />
          
          <TextInput
            label="Stock Quantity"
            value={formData.stock}
            onChangeText={(value) => setFormData(prev => ({ ...prev, stock: value }))}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
          />
          
          <TextInput
            label="Description"
            value={formData.description}
            onChangeText={(value) => setFormData(prev => ({ ...prev, description: value }))}
            multiline
            numberOfLines={3}
            mode="outlined"
            style={styles.input}
          />

          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={() => setModalVisible(false)}
              style={styles.modalButton}
            >
              {t.cancel}
            </Button>
            <Button
              mode="contained"
              onPress={handleSave}
              style={styles.modalButton}
              buttonColor="#FF9800"
            >
              {t.save}
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    color: '#FF9800',
  },
  scrollView: {
    flex: 1,
  },
  medicineCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  medicineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  medicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  company: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  description: {
    fontSize: 14,
    color: '#333',
    marginTop: 5,
  },
  medicineDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  stock: {
    fontSize: 14,
    fontWeight: '600',
  },
  lowStock: {
    color: '#F44336',
  },
  normalStock: {
    color: '#4CAF50',
  },
  editButton: {
    alignSelf: 'flex-start',
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 10,
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#FF9800',
  },
  input: {
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  modalButton: {
    minWidth: 100,
  },
});