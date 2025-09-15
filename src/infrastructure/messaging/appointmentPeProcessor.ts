import { SQSEvent } from 'aws-lambda';
import { RdsService } from '../database/rdsService';
import { EventBridgeService } from './eventBridgeService';

const rdsService = new RdsService();
const eventBridgeService = new EventBridgeService();

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    let appointmentId: string = '';
    let countryISO: string = '';

    try {
      const message = JSON.parse(record.body);
      appointmentId = message.appointmentId;
      countryISO = message.countryISO;
      
      console.log('Processing PE appointment:', message);

      // Simular inserción en RDS (PE)
      await rdsService.saveAppointment({
        appointmentId: message.appointmentId,
        insuredId: message.insuredId,
        scheduleId: message.scheduleId,
        countryISO: message.countryISO
      });

      // Publicar evento de completado
      await eventBridgeService.publishAppointmentCompleted({
        appointmentId: message.appointmentId,
        countryISO: message.countryISO,
        success: true
      });

      console.log('PE appointment processed successfully:', message.appointmentId);

    } catch (error) {
      console.error('Error processing PE appointment:', error);
      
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