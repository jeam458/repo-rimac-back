import axios from 'axios';

export class ExternalApiService {
  async createAppointment(data: any): Promise<void> {
    // Simular consumo de API externa para Chile
    const response = await axios.post('https://api.rimac.cl/appointments', {
      appointmentId: data.appointmentId,
      insuredId: data.insuredId,
      scheduleId: data.scheduleId
    });

    if (response.status !== 200) {
      throw new Error('Failed to create appointment in external system');
    }
  }
}