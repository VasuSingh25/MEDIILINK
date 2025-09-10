import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Title, Card, Text, Searchbar } from 'react-native-paper';
import { mockMedicines } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Medicine } from '@/types';

export default function MedicineSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMedicines, setFilteredMedicines] = useState(mockMedicines);
  const { t } = useLanguage();
  if (!t) return null; //

  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (query.trim()) {
      const filtered = mockMedicines.filter(medicine =>
        medicine.name.toLowerCase().includes(query.toLowerCase()) ||
        (medicine.company?.toLowerCase().includes(query.toLowerCase()) ?? false)
      );
      setFilteredMedicines(filtered);
    } else {
      setFilteredMedicines(mockMedicines);
    }
  };

  const renderMedicine = ({ item }: { item: Medicine }) => (
    <Card style={styles.medicineCard}>
      <Card.Content>
        <Text style={styles.medicineName}>{item.name}</Text>
        <Text style={styles.company}>{item.company}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.priceStock}>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.stock}>
            Stock: {item.stock > 0 ? item.stock : 'Out of Stock'}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LanguageSwitcher />

      <View style={styles.header}>
        <Title style={styles.title}>{t.searchMedicine}</Title>
      </View>

      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search medicines..."
          value={searchQuery || ''}
          onChangeText={handleSearch}
          style={styles.searchbar}
        />
      </View>

      <FlatList
        data={filteredMedicines}
        renderItem={renderMedicine}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  searchContainer: {
    padding: 15,
  },
  searchbar: {
    backgroundColor: 'white',
    elevation: 4,
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },
  medicineCard: {
    marginBottom: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  medicineName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 5,
  },
  company: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    marginBottom: 10,
  },
  priceStock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  stock: {
    fontSize: 14,
    color: '#666',
  },
});
