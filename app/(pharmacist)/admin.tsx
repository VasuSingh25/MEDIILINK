import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, DataTable } from 'react-native-paper';
import { mockFamilyMembers, mockMedicines } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Users, Package, MapPin } from 'lucide-react-native';

export default function AdminPanel() {
  const { t } = useLanguage();

  const mockPincodeAlerts = [
    { pincode: '110001', status: 'High Demand', medicines: 'Paracetamol, Cough Syrup' },
    { pincode: '110002', status: 'Low Stock', medicines: 'Amoxicillin' },
    { pincode: '110003', status: 'Normal', medicines: 'All available' }
  ];

  const lowStockMedicines = mockMedicines.filter(m => m.stock < 20);

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>Admin Panel</Title>
      </View>

      <Card style={styles.overviewCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>System Overview</Title>
          <View style={styles.overviewStats}>
            <View style={styles.overviewItem}>
              <Users size={32} color="#2196F3" />
              <Text style={styles.overviewNumber}>{mockFamilyMembers.length}</Text>
              <Text style={styles.overviewLabel}>Users</Text>
            </View>
            <View style={styles.overviewItem}>
              <Package size={32} color="#4CAF50" />
              <Text style={styles.overviewNumber}>{mockMedicines.length}</Text>
              <Text style={styles.overviewLabel}>Medicines</Text>
            </View>
            <View style={styles.overviewItem}>
              <MapPin size={32} color="#FF9800" />
              <Text style={styles.overviewNumber}>3</Text>
              <Text style={styles.overviewLabel}>Locations</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.usersCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>User Management</Title>
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Name</DataTable.Title>
              <DataTable.Title>Age</DataTable.Title>
              <DataTable.Title>Status</DataTable.Title>
            </DataTable.Header>
            {mockFamilyMembers.map((user) => (
              <DataTable.Row key={user.id}>
                <DataTable.Cell>{user.name}</DataTable.Cell>
                <DataTable.Cell>{user.age}</DataTable.Cell>
                <DataTable.Cell>Active</DataTable.Cell>
              </DataTable.Row>
            ))}
          </DataTable>
        </Card.Content>
      </Card>

      <Card style={styles.stockCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Stock Alerts</Title>
          {lowStockMedicines.length > 0 ? (
            lowStockMedicines.map((medicine) => (
              <View key={medicine.id} style={styles.stockAlert}>
                <Text style={styles.stockAlertText}>
                  {medicine.name} - Only {medicine.stock} units remaining
                </Text>
                <Text style={styles.stockAlertStatus}>LOW STOCK</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noAlerts}>All medicines are well stocked</Text>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.pincodeCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Pincode Alerts</Title>
          {mockPincodeAlerts.map((alert, index) => (
            <View key={index} style={styles.pincodeAlert}>
              <View style={styles.pincodeInfo}>
                <Text style={styles.pincodeNumber}>{alert.pincode}</Text>
                <Text style={styles.pincodeStatus}>{alert.status}</Text>
                <Text style={styles.pincodeMedicines}>{alert.medicines}</Text>
              </View>
              <View style={[
                styles.statusIndicator,
                alert.status === 'High Demand' ? styles.highDemand :
                alert.status === 'Low Stock' ? styles.lowStock : styles.normal
              ]} />
            </View>
          ))}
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
    color: '#FF9800',
    textAlign: 'center',
  },
  overviewCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },
  overviewStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  overviewItem: {
    alignItems: 'center',
  },
  overviewNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF9800',
    marginTop: 10,
  },
  overviewLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  usersCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  stockCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  stockAlert: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  stockAlertText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  stockAlertStatus: {
    fontSize: 12,
    color: '#F44336',
    fontWeight: 'bold',
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  noAlerts: {
    textAlign: 'center',
    color: '#4CAF50',
    fontStyle: 'italic',
  },
  pincodeCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
    marginBottom: 100,
  },
  pincodeAlert: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  pincodeInfo: {
    flex: 1,
  },
  pincodeNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  pincodeStatus: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  pincodeMedicines: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  highDemand: {
    backgroundColor: '#FF9800',
  },
  lowStock: {
    backgroundColor: '#F44336',
  },
  normal: {
    backgroundColor: '#4CAF50',
  },
});