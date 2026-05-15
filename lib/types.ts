export interface PetType {
  id: number;
  name: string;
}

export interface Visit {
  id: number;
  date: string;
  description: string;
}

export interface Pet {
  id: number;
  name: string;
  birthDate: string;
  type: string;
  visits: Visit[];
}

export interface Owner {
  id: number;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  telephone: string;
  email: string;
  pets: Pet[];
}

export interface Vet {
  id: number;
  firstName: string;
  lastName: string;
  specialties: string[];
}

export interface PaginatedResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}
