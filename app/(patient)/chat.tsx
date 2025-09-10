import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Title, TextInput, Button, Card, Text } from 'react-native-paper';
import { chatbotResponses } from '@/constants/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ChatMessage } from '@/types';

export default function ChatBot() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      message: 'Hello! I\'m your health assistant. How can I help you today?',
      isUser: false,
      timestamp: new Date().toISOString()
    }
  ]);
  const { t } = useLanguage();

  const handleSendMessage = () => {
    if (message.trim()) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        message: message,
        isUser: true,
        timestamp: new Date().toISOString()
      };

      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: getBotResponse(message.toLowerCase()),
        isUser: false,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, userMessage, botResponse]);
      setMessage('');
    }
  };

  const getBotResponse = (userMessage: string): string => {
    for (const key in chatbotResponses) {
      if (userMessage.includes(key)) {
        return chatbotResponses[key];
      }
    }
    return chatbotResponses.default;
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LanguageSwitcher />
      
      <View style={styles.header}>
        <Title style={styles.title}>{t.chatbot}</Title>
      </View>

      <ScrollView style={styles.messagesContainer}>
        {messages.map((msg) => (
          <Card
            key={msg.id}
            style={[
              styles.messageCard,
              msg.isUser ? styles.userMessage : styles.botMessage
            ]}
          >
            <Card.Content>
              <Text style={styles.messageText}>{msg.message}</Text>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Type your health question..."
          style={styles.input}
          mode="outlined"
          multiline
        />
        <Button
          mode="contained"
          onPress={handleSendMessage}
          disabled={!message.trim()}
          style={styles.sendButton}
        >
          {t.send}
        </Button>
      </View>
    </KeyboardAvoidingView>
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
  messagesContainer: {
    flex: 1,
    padding: 15,
  },
  messageCard: {
    marginBottom: 10,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#2196F3',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'white',
  },
  messageText: {
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    marginRight: 10,
    maxHeight: 100,
  },
  sendButton: {
    marginBottom: 8,
  },
});