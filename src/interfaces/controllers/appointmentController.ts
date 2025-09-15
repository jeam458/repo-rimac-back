import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { CreateAppointmentDto } from '../../application/dtos/createAppointmentDto';
import { validateAppointment } from '../../application/validators/appointmentValidator';
import { DynamoAppointmentRepository } from '../../infrastructure/database/dynamoAppointmentRepository';
import { SnsService } from '../../infrastructure/messaging/snsService';

const appointmentRepository = new DynamoAppointmentRepository();
const snsService = new SnsService();

export const createAppointment = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    const body = JSON.parse(event.body || '{}') as CreateAppointmentDto;
    
    // Validar datos
    const { error } = validateAppointment(body);
    if (error) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'Invalid input data',
          errors: error.details.map(detail => detail.message)
        })
      };
    }

    // Crear appointment en estado pending
    const appointment = await appointmentRepository.create({
      insuredId: body.insuredId,
      scheduleId: body.scheduleId,
      countryISO: body.countryISO,
      status: 'pending'
    });

    // Publicar mensaje en SNS
    await snsService.publishAppointmentMessage({
      appointmentId: appointment.appointmentId,
      insuredId: body.insuredId,
      scheduleId: body.scheduleId,
      countryISO: body.countryISO
    });

    return {
      statusCode: 202,
      body: JSON.stringify({
        message: 'Appointment scheduling in process',
        appointmentId: appointment.appointmentId
      })
    };

  } catch (error) {
    console.error('Error creating appointment:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal server error'
      })
    };
  }
};

export const getAppointments = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    const insuredId = event.pathParameters?.insuredId;
    
    if (!insuredId) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'insuredId is required'
        })
      };
    }

    const appointments = await appointmentRepository.findByInsuredId(insuredId);

    return {
      statusCode: 200,
      body: JSON.stringify({
        appointments
      })
    };

  } catch (error) {
    console.error('Error getting appointments:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal server error'
      })
    };
  }
};