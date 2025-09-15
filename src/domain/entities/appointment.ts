export interface Appointment {
  appointmentId: string;
  insuredId: string;
  scheduleId: number;
  countryISO: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AppointmentDetails {
  scheduleId: number;
  centerId: number;
  specialtyId: number;
  medicId: number;
  date: string;
}