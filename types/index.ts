export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'patient' | 'doctor' | 'pharmacist';
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  photo: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  doctor: string;
  diagnosis: string;
  prescription: string;
  notes: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'consultation' | 'follow-up' | 'emergency';
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Medicine {
  id: string;
  name: string;
  company: string;
  price: number;
  stock: number;
  description: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  doctorName: string;
  medicines: Array<{
    name: string;
    dosage: string;
    duration: string;
  }>;
  date: string;
  status: 'pending' | 'fulfilled' | 'rejected';
}

export interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: string;
}