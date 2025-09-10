import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'expo-router';
import { RootState } from '@/store';
import { clearUser } from '@/store/authSlice';
import { mockAppointments } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { LogOut, Calendar, Users, FileText } from 'lucide-react-native';

export default function DoctorDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useLanguage();

  const handleLogout = () => {
    dispatch(clearUser());
    router.replace('/');
  };

  const todaysAppointments = mockAppointments.filter(
    apt => apt.date === new Date().toISOString().split('T')[0]
  );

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
              <Calendar size={24} color="#4CAF50" />
              <Text style={styles.statNumber}>{todaysAppointments.length}</Text>
              <Text style={styles.statLabel}>Appointments</Text>
            </View>
            <View style={styles.statItem}>
              <Users size={24} color="#2196F3" />
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Patients</Text>
            </View>
            <View style={styles.statItem}>
              <FileText size={24} color="#FF9800" />
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Prescriptions</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.appointmentsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>{t.upcomingAppointments}</Title>
          {mockAppointments.slice(0, 3).map((appointment) => (
            <View key={appointment.id} style={styles.appointmentItem}>
              <View style={styles.appointmentInfo}>
                <Text style={styles.patientName}>{appointment.patientName}</Text>
                <Text style={styles.appointmentTime}>
                  {appointment.date} at {appointment.time}
                </Text>
                <Text style={styles.appointmentType}>
                  Type: {appointment.type}
                </Text>
              </View>
              <View style={[
                styles.statusBadge,
                appointment.status === 'scheduled' ? styles.scheduledStatus : styles.completedStatus
              ]}>
                <Text style={styles.statusText}>{appointment.status}</Text>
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
              onPress={() => router.push('/(doctor)/prescription')}
              style={styles.actionButton}
              buttonColor="#4CAF50"
            >
              Create Prescription
            </Button>
            <Button
              mode="contained"
              onPress={() => router.push('/(doctor)/patients')}
              style={styles.actionButton}
              buttonColor="#2196F3"
            >
              View Patients
            </Button>
            <Button
              mode="contained"
              onPress={() => router.push('/(doctor)/ai-diagnosis')}
              style={styles.actionButton}
              buttonColor="#FF9800"
            >
              AI Diagnosis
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
    color: '#4CAF50',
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
    color: '#4CAF50',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  appointmentsCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  appointmentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  appointmentInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  appointmentTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  appointmentType: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
    textTransform: 'capitalize',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scheduledStatus: {
    backgroundColor: '#E3F2FD',
  },
  completedStatus: {
    backgroundColor: '#E8F5E8',
  },
  statusText: {
    fontSize: 12,
    textTransform: 'capitalize',
    color: '#666',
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