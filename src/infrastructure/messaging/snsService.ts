import { SNS } from 'aws-sdk';

export class SnsService {
  private sns: SNS;
  private topicArn: string;

  constructor() {
    this.sns = new SNS();
    this.topicArn = process.env.SNS_TOPIC_ARN || '';
  }

  async publishAppointmentMessage(message: any): Promise<string> {
    const params: SNS.PublishInput = {
      TopicArn: this.topicArn,
      Message: JSON.stringify(message),
      MessageAttributes: {
        countryISO: {
          DataType: 'String',
          StringValue: message.countryISO
        }
      }
    };

    const result = await this.sns.publish(params).promise();
    return result.MessageId || '';
  }
}