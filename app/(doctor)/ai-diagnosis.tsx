import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Text, TextInput, Button, Chip } from 'react-native-paper';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function AIDiagnosis() {
  const [symptoms, setSymptoms] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { t } = useLanguage();

  const mockAISuggestions = [
    'Common Cold - Based on symptoms: runny nose, cough, mild fever',
    'Viral Infection - Consider rest and symptomatic treatment',
    'Allergic Rhinitis - If symptoms persist, consider allergy testing',
    'Upper Respiratory Infection - Monitor for complications'
  ];

  const getAISuggestions = () => {
    if (symptoms.trim()) {
      setSuggestions(mockAISuggestions);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.aiDiagnosis}</Title>
        <Text style={styles.subtitle}>AI-Assisted Diagnostic Suggestions</Text>
      </View>

      <Card style={styles.inputCard}>
        <Card.Content>
          <TextInput
            label="Patient Age"
            value={patientAge}
            onChangeText={setPatientAge}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
          />
          
          <TextInput
            label="Symptoms (describe all symptoms)"
            value={symptoms}
            onChangeText={setSymptoms}
            multiline
            numberOfLines={6}
            mode="outlined"
            style={styles.input}
            placeholder="e.g., headache, fever, cough, runny nose..."
          />

          <Button
            mode="contained"
            onPress={getAISuggestions}
            style={styles.analyzeButton}
            disabled={!symptoms.trim()}
            buttonColor="#4CAF50"
          >
            Get AI Suggestions
          </Button>
        </Card.Content>
      </Card>

      {suggestions.length > 0 && (
        <Card style={styles.suggestionsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>AI Diagnostic Suggestions</Title>
            
            <View style={styles.disclaimer}>
              <Text style={styles.disclaimerText}>
                ⚠️ These are AI-generated suggestions for reference only. 
                Always use your clinical judgment for final diagnosis.
              </Text>
            </View>

            {suggestions.map((suggestion, index) => (
              <Card key={index} style={styles.suggestionItem}>
                <Card.Content>
                  <View style={styles.suggestionHeader}>
                    <Chip mode="outlined" compact>
                      Suggestion {index + 1}
                    </Chip>
                  </View>
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </Card.Content>
              </Card>
            ))}

            <Card style={styles.recommendationsCard}>
              <Card.Content>
                <Title style={styles.recTitle}>Recommended Actions:</Title>
                <Text style={styles.recommendation}>
                  • Conduct thorough physical examination
                </Text>
                <Text style={styles.recommendation}>
                  • Consider patient's medical history
                </Text>
                <Text style={styles.recommendation}>
                  • Order relevant tests if necessary
                </Text>
                <Text style={styles.recommendation}>
                  • Monitor patient response to treatment
                </Text>
              </Card.Content>
            </Card>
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
    color: '#4CAF50',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  inputCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
  },
  input: {
    marginBottom: 15,
  },
  analyzeButton: {
    paddingVertical: 5,
  },
  suggestionsCard: {
    margin: 15,
    backgroundColor: 'white',
    elevation: 4,
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#4CAF50',
    marginBottom: 15,
  },
  disclaimer: {
    backgroundColor: '#FFF3CD',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  disclaimerText: {
    fontSize: 14,
    color: '#856404',
  },
  suggestionItem: {
    marginBottom: 15,
    backgroundColor: '#f8f9fa',
  },
  suggestionHeader: {
    marginBottom: 10,
  },
  suggestionText: {
    fontSize: 16,
    lineHeight: 24,
  },
  recommendationsCard: {
    backgroundColor: '#E8F5E8',
    marginTop: 15,
  },
  recTitle: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 10,
  },
  recommendation: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
});