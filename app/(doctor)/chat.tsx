import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Card, Text, Button } from 'react-native-paper';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Video, MessageCircle, Phone } from 'lucide-react-native';

export default function DoctorChat() {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>Patient Communication</Title>
      </View>

      <Card style={styles.featuresCard}>
        <Card.Content>
          <View style={styles.feature}>
            <Video size={32} color="#4CAF50" />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Video Consultation</Text>
              <Text style={styles.featureDescription}>
                Conduct video calls with patients for remote consultations
              </Text>
              <Button mode="contained" compact style={styles.featureButton}>
                Start Video Call
              </Button>
            </View>
          </View>

          <View style={styles.feature}>
            <MessageCircle size={32} color="#2196F3" />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Patient Chat</Text>
              <Text style={styles.featureDescription}>
                Send messages and files to patients securely
              </Text>
              <Button mode="contained" compact style={styles.featureButton}>
                Open Chat
              </Button>
            </View>
          </View>

          <View style={styles.feature}>
            <Phone size={32} color="#FF9800" />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Voice Call</Text>
              <Text style={styles.featureDescription}>
                Quick voice consultations for urgent cases
              </Text>
              <Button mode="contained" compact style={styles.featureButton}>
                Voice Call
              </Button>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.recentChats}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Recent Conversations</Title>
          <Text style={styles.placeholder}>
            No recent conversations. Start a new consultation to see patient chats here.
          </Text>
        </Card.Content>
      </Card>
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
    color: '#4CAF50',
    textAlign: 'center',
  },
  featuresCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  featureContent: {
    marginLeft: 15,
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
  featureButton: {
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  recentChats: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },
  placeholder: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
  },
});