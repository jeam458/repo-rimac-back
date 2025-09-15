import { Appointment } from '../entities/appointment';

export interface AppointmentRepository {
  create(appointment: Omit<Appointment, 'appointmentId'>): Promise<Appointment>;
  updateStatus(appointmentId: string, status: Appointment['status']): Promise<Appointment>;
  findByInsuredId(insuredId: string): Promise<Appointment[]>;
  findById(appointmentId: string): Promise<Appointment | null>;
}