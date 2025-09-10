import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'expo-router';
import { RootState } from '@/store';
import { clearUser } from '@/store/authSlice';
import { mockPrescriptions, mockMedicines } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { LogOut, FileText, Package, CircleAlert as AlertCircle } from 'lucide-react-native';

export default function PharmacistDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useLanguage();

  const handleLogout = () => {
    dispatch(clearUser());
    router.replace('/');
  };

  const pendingPrescriptions = mockPrescriptions.filter(p => p.status === 'pending');
  const lowStockMedicines = mockMedicines.filter(m => m.stock < 20);

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.welcomeText}>Welcome, {user?.name}!</Title>
        <Button
          mode="text"
          onPress={handleLogout}
          icon={() => <LogOut size={16} color="#666" />}
          compact
        >
          {t.logout}
        </Button>
      </View>

      <Card style={styles.statsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Today's Overview</Title>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <FileText size={24} color="#FF9800" />
              <Text style={styles.statNumber}>{pendingPrescriptions.length}</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={styles.statItem}>
              <Package size={24} color="#4CAF50" />
              <Text style={styles.statNumber}>{mockMedicines.length}</Text>
              <Text style={styles.statLabel}>Medicines</Text>
            </View>
            <View style={styles.statItem}>
              <AlertCircle size={24} color="#F44336" />
              <Text style={styles.statNumber}>{lowStockMedicines.length}</Text>
              <Text style={styles.statLabel}>Low Stock</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.alertsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Alerts</Title>
          {lowStockMedicines.slice(0, 3).map((medicine) => (
            <View key={medicine.id} style={styles.alertItem}>
              <AlertCircle size={20} color="#F44336" />
              <Text style={styles.alertText}>
                {medicine.name} - Only {medicine.stock} units left
              </Text>
            </View>
          ))}
          {lowStockMedicines.length === 0 && (
            <Text style={styles.noAlerts}>No stock alerts at this time</Text>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.prescriptionsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Recent Prescriptions</Title>
          {pendingPrescriptions.slice(0, 3).map((prescription) => (
            <View key={prescription.id} style={styles.prescriptionItem}>
              <View style={styles.prescriptionInfo}>
                <Text style={styles.patientName}>{prescription.patientName}</Text>
                <Text style={styles.doctorName}>by {prescription.doctorName}</Text>
                <Text style={styles.prescriptionDate}>{prescription.date}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{prescription.status}</Text>
              </View>
            </View>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.quickActionsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Quick Actions</Title>
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={() => router.push('/(pharmacist)/prescriptions')}
              style={styles.actionButton}
              buttonColor="#FF9800"
            >
              View Prescriptions
            </Button>
            <Button
              mode="contained"
              onPress={() => router.push('/(pharmacist)/stock')}
              style={styles.actionButton}
              buttonColor="#4CAF50"
            >
              Manage Stock
            </Button>
            <Button
              mode="contained"
              onPress={() => router.push('/(pharmacist)/admin')}
              style={styles.actionButton}
              buttonColor="#2196F3"
            >
              Admin Panel
            </Button>
          </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  welcomeText: {
    fontSize: 24,
    color: '#FF9800',
  },
  statsCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF9800',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  alertsCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  alertText: {
    marginLeft: 10,
    color: '#F44336',
    fontSize: 14,
  },
  noAlerts: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
  },
  prescriptionsCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  prescriptionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  prescriptionInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  doctorName: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  prescriptionDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#FF9800',
    textTransform: 'capitalize',
  },
  quickActionsCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
    marginBottom: 100,
  },
  actionButtons: {
    gap: 10,
  },
  actionButton: {
    paddingVertical: 5,
  },
});