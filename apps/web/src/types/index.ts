export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
}

export interface Donation {
  id: string;
  amount: number;
  donorId: string;
  eventId: string;
  createdAt: Date;
}