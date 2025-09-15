import { EventBridge } from 'aws-sdk';

export interface AppointmentCompletedEvent {
  appointmentId: string;
  countryISO: string;
  success: boolean;
  error?: string;
}

export class EventBridgeService {
  private eventBridge: EventBridge;
  private eventBusName: string;

  constructor() {
    this.eventBridge = new EventBridge();
    this.eventBusName = 'default'; // Usar el event bus por defecto
  }

  async publishAppointmentCompleted(event: AppointmentCompletedEvent): Promise<string> {
    const params: EventBridge.PutEventsRequest = {
      Entries: [
        {
          Source: 'appointment.processor',
          DetailType: 'appointment.completed',
          Detail: JSON.stringify({
            appointmentId: event.appointmentId,
            countryISO: event.countryISO,
            success: event.success,
            error: event.error,
            timestamp: new Date().toISOString()
          }),
          EventBusName: this.eventBusName
        }
      ]
    };

    try {
      const result = await this.eventBridge.putEvents(params).promise();
      return result.Entries?.[0]?.EventId || '';
    } catch (error) {
      console.error('Error publishing event to EventBridge:', error);
      throw error;
    }
  }
}