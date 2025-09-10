import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, Button, TextInput } from 'react-native-paper';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import Toast from 'react-native-toast-message';

export default function AppointmentBooking() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const { t } = useLanguage();

  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

  const handleBookAppointment = () => {
    if (selectedDate && selectedTime) {
      Toast.show({
        type: 'success',
        text1: 'Appointment Booked!',
        text2: `${selectedDate} at ${selectedTime}`,
      });
      setSelectedDate('');
      setSelectedTime('');
      setNotes('');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.bookAppointment}</Title>
      </View>

      <Card style={styles.calendarCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Select Date</Title>
          
        </Card.Content>
      </Card>

      {selectedDate && (
        <Card style={styles.timeCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Select Time</Title>
            <View style={styles.timeGrid}>
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  mode={selectedTime === time ? 'contained' : 'outlined'}
                  onPress={() => setSelectedTime(time)}
                  style={styles.timeSlot}
                  compact
                >
                  {time}
                </Button>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}

      <Card style={styles.notesCard}>
        <Card.Content>
          <TextInput
            label="Notes (Optional)"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            mode="outlined"
          />
        </Card.Content>
      </Card>

      {selectedDate && selectedTime && (
        <Card style={styles.confirmCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Appointment Summary</Title>
            <Text style={styles.summaryText}>Date: {selectedDate}</Text>
            <Text style={styles.summaryText}>Time: {selectedTime}</Text>
            <Text style={styles.summaryText}>Doctor: Dr. Smith</Text>
            {notes && <Text style={styles.summaryText}>Notes: {notes}</Text>}
            
            <Button
              mode="contained"
              onPress={handleBookAppointment}
              style={styles.bookButton}
            >
              {t.confirm} Appointment
            </Button>
          </Card.Content>
        </Card>
      )}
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
    color: '#2196F3',
    textAlign: 'center',
  },
  calendarCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  timeCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  notesCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  confirmCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeSlot: {
    minWidth: 80,
  },
  summaryText: {
    fontSize: 16,
    marginBottom: 8,
  },
  bookButton: {
    marginTop: 20,
    paddingVertical: 5,
  },
});