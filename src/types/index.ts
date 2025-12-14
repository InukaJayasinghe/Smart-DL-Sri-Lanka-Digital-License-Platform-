export interface User {
  id: string;
  name: string;
  nameSinhala?: string;
  nameTamil?: string;
  nic: string;
  licenseNumber: string;
  email: string;
  phone: string;
  address: string;
  profileImage: string;
  points: number;
  maxPoints: number;
  licenseStatus: 'active' | 'suspended' | 'expired' | 'warning';
  licenseExpiry: string;
  issueDate: string;
  category: string[];
  biometricEnabled: boolean;
  darkMode: boolean;
  language: 'en' | 'si' | 'ta';
  rank: number;
  badge: string;
  achievements: string[];
  monthlyScore: number;
  safetyStreak: number;
}

export interface Offense {
  id: string;
  userId: string;
  type: string;
  description: string;
  date: string;
  time: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  fineAmount: number;
  pointsDeducted: number;
  status: 'pending' | 'paid' | 'overdue' | 'disputed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  evidence?: string;
  aiDetected: boolean;
  notificationSent: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'offense' | 'accident' | 'warning' | 'achievement' | 'payment';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  actionRequired?: boolean;
}

export interface AccidentAlert {
  id: string;
  location: string;
  coordinates: { lat: number; lng: number };
  severity: 'minor' | 'major' | 'critical';
  timestamp: string;
  distance: number;
  description: string;
  trafficImpact: 'low' | 'medium' | 'high';
}

export interface DrivingStats {
  totalDistance: number;
  safeDistance: number;
  violationFreeMonths: number;
  averageScore: number;
  improvementRate: number;
  rankPosition: number;
  totalDrivers: number;
}