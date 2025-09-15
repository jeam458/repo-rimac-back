import { SQSEvent } from 'aws-lambda';
import { ExternalApiService } from '../http/externalApiService';
import { EventBridgeService } from './eventBridgeService';

const externalApiService = new ExternalApiService();
const eventBridgeService = new EventBridgeService();

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    let appointmentId: string = '';
    let countryISO: string = '';

    try {
      const message = JSON.parse(record.body);
      appointmentId = message.appointmentId;
      countryISO = message.countryISO;
      
      console.log('Processing CL appointment:', message);

      // Consumir API externa (CL)
      await externalApiService.createAppointment({
        appointmentId: message.appointmentId,
        insuredId: message.insuredId,
        scheduleId: message.scheduleId
      });

      // Publicar evento de completado
      await eventBridgeService.publishAppointmentCompleted({
        appointmentId: message.appointmentId,
        countryISO: message.countryISO,
        success: true
      });

      console.log('CL appointment processed successfully:', message.appointmentId);

    } catch (error) {
      console.error('Error processing CL appointment:', error);
      
      // Publicar evento de fallo - Usando las variables definidas fuera del try
      await eventBridgeService.publishAppointmentCompleted({
        appointmentId: appointmentId,
        countryISO: countryISO,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
};