import { DynamoDB } from 'aws-sdk';
import { Appointment } from '../../domain/entities/appointment';
import { AppointmentRepository } from '../../domain/repositories/appointmentRepository';
import { v4 as uuidv4 } from 'uuid';

export class DynamoAppointmentRepository implements AppointmentRepository {
  private dynamoDb: DynamoDB.DocumentClient;
  private tableName: string;

  constructor() {
    this.dynamoDb = new DynamoDB.DocumentClient();
    this.tableName = process.env.DYNAMODB_TABLE || 'appointments-dev';
  }

  async create(appointmentData: Omit<Appointment, 'appointmentId'>): Promise<Appointment> {
    const appointment: Appointment = {
      ...appointmentData,
      appointmentId: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const params: DynamoDB.DocumentClient.PutItemInput = {
      TableName: this.tableName,
      Item: appointment
    };

    await this.dynamoDb.put(params).promise();
    return appointment;
  }

  async updateStatus(appointmentId: string, status: Appointment['status']): Promise<Appointment> {
    const params: DynamoDB.DocumentClient.UpdateItemInput = {
      TableName: this.tableName,
      Key: { appointmentId },
      UpdateExpression: 'set #status = :status, updatedAt = :updatedAt',
      ExpressionAttributeNames: {
        '#status': 'status'
      },
      ExpressionAttributeValues: {
        ':status': status,
        ':updatedAt': new Date().toISOString()
      },
      ReturnValues: 'ALL_NEW'
    };

    const result = await this.dynamoDb.update(params).promise();
    return result.Attributes as Appointment;
  }

  async findByInsuredId(insuredId: string): Promise<Appointment[]> {
    const params: DynamoDB.DocumentClient.QueryInput = {
      TableName: this.tableName,
      IndexName: 'insuredId-index',
      KeyConditionExpression: 'insuredId = :insuredId',
      ExpressionAttributeValues: {
        ':insuredId': insuredId
      }
    };

    const result = await this.dynamoDb.query(params).promise();
    return result.Items as Appointment[] || [];
  }

  async findById(appointmentId: string): Promise<Appointment | null> {
    const params: DynamoDB.DocumentClient.GetItemInput = {
      TableName: this.tableName,
      Key: { appointmentId }
    };

    const result = await this.dynamoDb.get(params).promise();
    return result.Item as Appointment || null;
  }
}