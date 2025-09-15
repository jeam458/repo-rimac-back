import { SQSEvent } from 'aws-lambda';
import { DynamoAppointmentRepository } from '../database/dynameAppointmentRepository';

const appointmentRepository = new DynamoAppointmentRepository();

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    try {
      const message = JSON.parse(record.body);
      const detail = message.detail;
      
      // Actualizar estado en DynamoDB
      await appointmentRepository.updateStatus(
        detail.appointmentId,
        detail.success ? 'completed' : 'failed'
      );

      console.log(`Appointment ${detail.appointmentId} updated to ${detail.success ? 'completed' : 'failed'}`);

    } catch (error) {
      console.error('Error processing response:', error);
    }
  }
};