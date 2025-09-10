import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Title, Card, Text, Button, Avatar } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { clearUser } from '@/store/authSlice';
import { useLanguage } from '@/hooks/useLanguage';
import { mockFamilyMembers } from '@/constants/mockData';
import { Video, Calendar, MessageCircle, LogOut } from 'lucide-react-native';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import Toast from 'react-native-toast-message';

export default function PatientHome() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { t } = useLanguage();

  const handleLogout = () => {
    dispatch(clearUser());
  };

  const showNotification = (message: string) => {
    Toast.show({
      type: 'info',
      text1: 'Notification',
      text2: message,
    });
  };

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

      <Card style={styles.quickActions}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Quick Actions</Title>
          <View style={styles.actionGrid}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push('/(patient)/appointment')}
            >
              <Calendar size={24} color="#2196F3" />
              <Text style={styles.actionText}>Book Appointment</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => showNotification('Video call feature activated!')}
            >
              <Video size={24} color="#4CAF50" />
              <Text style={styles.actionText}>Video Call</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push('/(patient)/chat')}
            >
              <MessageCircle size={24} color="#FF9800" />
              <Text style={styles.actionText}>Health Chat</Text>
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.familyCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>{t.familyMembers}</Title>
          {mockFamilyMembers.map((member) => (
            <View key={member.id} style={styles.familyMember}>
              <Avatar.Image 
                size={50} 
                source={{ uri: member.avatar }} 
              />
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberDetails}>
                  {member.relation}, {member.age} years
                </Text>
              </View>
            </View>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.notificationCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Recent Notifications</Title>
          <TouchableOpacity 
            onPress={() => showNotification('Your appointment with Dr. Smith is tomorrow at 10 AM')}
          >
            <Text style={styles.notification}>
              🔔 Appointment reminder: Tomorrow at 10:00 AM
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => showNotification('Your prescription is ready for pickup')}
          >
            <Text style={styles.notification}>
              💊 Prescription ready for pickup
            </Text>
          </TouchableOpacity>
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
    color: '#2196F3',
  },
  quickActions: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: 15,
  },
  actionText: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
  },
  familyCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  familyMember: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  memberInfo: {
    marginLeft: 15,
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
  },
  memberDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  notificationCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
    marginBottom: 100,
  },
  notification: {
    padding: 10,
    backgroundColor: '#f0f8ff',
    marginBottom: 8,
    borderRadius: 8,
    color: '#2196F3',
  },
});