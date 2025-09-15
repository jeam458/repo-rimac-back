import mysql from 'mysql2/promise';

export class RdsService {
  private connection: mysql.Connection | null = null;

  private async getConnection(): Promise<mysql.Connection> {
    if (!this.connection) {
      this.connection = await mysql.createConnection({
        host: process.env.RDS_HOST,
        user: process.env.RDS_USER,
        password: process.env.RDS_PASSWORD,
        database: process.env.RDS_DATABASE
      });
    }
    return this.connection;
  }

  async saveAppointment(data: any): Promise<void> {
    const connection = await this.getConnection();
    
    await connection.execute(
      `INSERT INTO appointments (appointment_id, insured_id, schedule_id, country_iso, created_at) 
       VALUES (?, ?, ?, ?, NOW())`,
      [data.appointmentId, data.insuredId, data.scheduleId, data.countryISO]
    );
  }
}