// Mock data for demonstration purposes
export const mockFamilyMembers = [
  {
    id: '1',
    name: 'Neha Sharma',
    relation: 'Spouse',
    age: 30,
    avatar: '👩',
    phone: '+919876543210',
    emergencyContact: true,
  },
  {
    id: '2',
    name: 'Rohan Sharma',
    relation: 'Son',
    age: 7,
    avatar: '👦',
    phone: '',
    emergencyContact: false,
  },
  {
    id: '3',
    name: 'Ananya Sharma',
    relation: 'Daughter',
    age: 5,
    avatar: '👧',
    phone: '',
    emergencyContact: false,
  },
  {
    id: '4',
    name: 'Rajesh Sharma',
    relation: 'Father',
    age: 60,
    avatar: '👨',
    phone: '+919812345678',
    emergencyContact: true,
  },
];

export const mockMedicalRecords = [
  {
    id: '1',
    patientId: '1',
    date: '2024-01-15',
    type: 'Consultation',
    doctor: 'Dr. Priya Mehta',
    diagnosis: 'Hypertension',
    prescription: ['Amlodipine 5mg', 'Telmisartan 40mg'],
    notes: 'Blood pressure elevated. Advised medication and lifestyle changes.',
  },
  {
    id: '2',
    patientId: '2',
    date: '2024-01-10',
    type: 'Check-up',
    doctor: 'Dr. Arjun Singh',
    diagnosis: 'Healthy',
    prescription: [],
    notes: 'Routine pediatric check-up. All vitals normal.',
  },
];

export const mockAppointments = [
  {
    id: '1',
    patientName: 'Vikram Patel',
    doctorName: 'Dr. Priya Mehta',
    date: '2024-01-20',
    time: '10:00 AM',
    type: 'Consultation',
    status: 'confirmed',
  },
  {
    id: '2',
    patientName: 'Sanya Kapoor',
    doctorName: 'Dr. Arjun Singh',
    date: '2024-01-20',
    time: '2:00 PM',
    type: 'Follow-up',
    status: 'confirmed',
  },
  {
    id: '3',
    patientName: 'Amit Joshi',
    doctorName: 'Dr. Priya Mehta',
    date: '2024-01-21',
    time: '9:00 AM',
    type: 'Check-up',
    status: 'pending',
  },
];

export const mockPatients = [
  {
    id: '1',
    name: 'Vikram Patel',
    age: 45,
    gender: 'Male',
    phone: '+919876543211',
    email: 'vikram.patel@email.com',
    lastVisit: '2024-01-15',
    condition: 'Hypertension',
  },
  {
    id: '2',
    name: 'Sanya Kapoor',
    age: 32,
    gender: 'Female',
    phone: '+919812345679',
    email: 'sanya.kapoor@email.com',
    lastVisit: '2024-01-10',
    condition: 'Diabetes',
  },
];

export const mockMedicines = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    company: 'Cipla',
    price: 20.00,
    stock: 30,
    description: 'Pain reliever and fever reducer',
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    company: 'Sun Pharma',
    price: 40.00,
    stock: 50,
    description: 'Antibiotic for bacterial infections',
  },
  {
    id: '3',
    name: 'Amlodipine 5mg',
    company: 'Dr. Reddy\'s',
    price: 35.00,
    stock: 100,
    description: 'For hypertension management',
  },
];

export const mockPrescriptions = [
  {
    id: '1',
    patientName: 'Vikram Patel',
    doctorName: 'Priya Mehta',
    date: '2024-01-20',
    status: 'pending',
    medicines: [
      { name: 'Amlodipine 5mg', dosage: '1 tablet daily', quantity: 30 },
      { name: 'Telmisartan 40mg', dosage: '1 tablet daily', quantity: 30 },
    ],
  },
  {
    id: '2',
    patientName: 'Sanya Kapoor',
    doctorName: 'Arjun Singh',
    date: '2024-01-19',
    status: 'completed',
    medicines: [
      { name: 'Metformin 500mg', dosage: '2 tablets daily', quantity: 60 },
    ],
  },
];

export const mockInventory = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    quantity: 200,
    minStock: 50,
    price: 20.00,
    supplier: 'Cipla',
    expiryDate: '2025-12-31',
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    quantity: 20,
    minStock: 25,
    price: 40.00,
    supplier: 'Sun Pharma',
    expiryDate: '2025-06-30',
  },
  {
    id: '3',
    name: 'Amlodipine 5mg',
    quantity: 120,
    minStock: 30,
    price: 35.00,
    supplier: 'Dr. Reddy\'s',
    expiryDate: '2025-09-15',
  },
];

export const mockChatbotResponses = {
  'fever': 'For fever, you can take paracetamol 500mg every 6-8 hours. Drink plenty of water and rest. If fever persists for more than 3 days or goes above 102°F, consult a doctor.',
  'headache': 'For headaches, rest in a quiet, dark room. You may take over-the-counter pain relievers like paracetamol or ibuprofen. If frequent or severe, consult a doctor.',
  'cough': 'For cough, drink warm water with honey and ginger. Avoid cold drinks. If cough persists for more than a week or has blood, consult a doctor immediately.',
  'stomach pain': 'For mild stomach pain, avoid spicy and oily food. Drink water and eat light meals. If pain is severe or persistent, consult a doctor.',
  'default': 'I understand your concern. For proper medical advice, consult a qualified doctor. You can book an appointment through the app or visit the nearest healthcare facility.',
};
