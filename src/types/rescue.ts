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

export interface RescueCase {
  id: string;
  species: AnimalSpecies;
  urgency: UrgencyLevel;
  status: RescueStatus;
  summary: string;
  location: Coordinates;
  addressLabel: string;
  reportedById: string;
  assignedShelterId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdoptionListing {
  id: string;
  animalName: string;
  species: AnimalSpecies;
  ageLabel: string;
  status: AdoptionStatus;
  vaccinated: boolean;
  sterilized: boolean;
  shelterId: string;
  photoUrl: string | null;
  bio: string;
  createdAt: string;
}

export interface ShelterOrganization {
  id: string;
  name: string;
  verified: boolean;
  location: Coordinates;
  city: string;
  contactPhone: string;
}
