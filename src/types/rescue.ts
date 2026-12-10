import type { Coordinates } from '@/types/common';

export type AnimalSpecies = 'dog' | 'cat' | 'cattle' | 'bird' | 'other';

export type UrgencyLevel = 'critical' | 'high' | 'moderate' | 'low';

export type RescueStatus =
  | 'reported'
  | 'dispatched'
  | 'in_treatment'
  | 'stabilized'
  | 'closed';

export type AdoptionStatus = 'available' | 'pending_review' | 'adopted';

export type UserRole = 'citizen' | 'volunteer' | 'ngo' | 'admin';

export interface RescueTimelineEvent {
  timestamp: string;
  title: string;
  actor: string;
  note: string;
}

export interface RescueCase {
  id: string;
  caseCode: string;
  species: AnimalSpecies;
  urgency: UrgencyLevel;
  status: RescueStatus;
  title: string;
  summary: string;
  injuryNotes: string;
  location: Coordinates;
  addressLabel: string;
  wardZone: string;
  reportedById: string;
  reporterName: string;
  assignedVolunteerName: string | null;
  assignedShelterId: string | null;
  assignedShelterName: string | null;
  timeline: RescueTimelineEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface AdoptionListing {
  id: string;
  animalName: string;
  species: AnimalSpecies;
  breedLabel: string;
  ageLabel: string;
  gender: 'Male' | 'Female';
  size: 'Small' | 'Medium' | 'Large';
  status: AdoptionStatus;
  vaccinated: boolean;
  sterilized: boolean;
  microchipped: boolean;
  goodWithKids: boolean;
  goodWithPets: boolean;
  shelterId: string;
  shelterName: string;
  cityArea: string;
  photoUrl: string | null;
  accentColor: string;
  bio: string;
  medicalSummary: string;
  createdAt: string;
}

export interface ShelterOrganization {
  id: string;
  name: string;
  verified: boolean;
  verificationStatus: 'verified' | 'pending' | 'flagged';
  registrationId: string;
  location: Coordinates;
  city: string;
  zone: string;
  address: string;
  contactPhone: string;
  contactEmail: string;
  capacityUsed: number;
  capacityTotal: number;
  specialties: string[];
}

export interface MedicalRecord {
  id: string;
  animalName: string;
  species: AnimalSpecies;
  shelterName: string;
  vetName: string;
  procedureType: 'Vaccination' | 'Sterilization' | 'Trauma Care' | 'Follow-up';
  status: 'Completed' | 'Scheduled' | 'In Recovery';
  recordedAt: string;
  notes: string;
}

export interface PlatformUserSummary {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  zone: string;
  status: 'Active' | 'Pending Review' | 'Suspended';
  joinedAt: string;
}

export interface AdoptionModerationItem {
  id: string;
  animalName: string;
  shelterName: string;
  applicantCount: number;
  moderationStatus: 'Approved' | 'Pending Review' | 'Needs Info';
  submittedAt: string;
}
