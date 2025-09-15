# Retorio Rimac Backend

Sistema de agendamiento de citas médicas para Rimac con arquitectura serverless.

## Requisitos

- Node.js 18.x
- Serverless Framework
- AWS CLI configurado

## Instalación

```bash
npm install

{
  "info": {
    "name": "Rimac Appointment API",
    "description": "API para agendamiento de citas médicas - Reto Técnico",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/dev",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev"]
        }
      },
      "response": []
    },
    {
      "name": "Create Appointment - PE (Success)",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"insuredId\": \"12345\",\n  \"scheduleId\": 100,\n  \"countryISO\": \"PE\"\n}"
        },
        "url": {
          "raw": "http://localhost:3000/dev/appointments",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev", "appointments"]
        }
      },
      "response": []
    },
    {
      "name": "Create Appointment - CL (Success)",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"insuredId\": \"67890\",\n  \"scheduleId\": 200,\n  \"countryISO\": \"CL\"\n}"
        },
        "url": {
          "raw": "http://localhost:3000/dev/appointments",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev", "appointments"]
        }
      },
      "response": []
    },
    {
      "name": "Create Appointment - Invalid Data",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"insuredId\": \"123\",\n  \"scheduleId\": 0,\n  \"countryISO\": \"MX\"\n}"
        },
        "url": {
          "raw": "http://localhost:3000/dev/appointments",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev", "appointments"]
        }
      },
      "response": []
    },
    {
      "name": "Get Appointments by InsuredId - Success",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/dev/appointments/12345",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev", "appointments", "12345"]
        }
      },
      "response": []
    },
    {
      "name": "Get Appointments - No appointments",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/dev/appointments/99999",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev", "appointments", "99999"]
        }
      },
      "response": []
    },
    {
      "name": "Get Appointments - Invalid insuredId",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/dev/appointments/123",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["dev", "appointments", "123"]
        }
      },
      "response": []
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000/dev",
      "type": "string"
    }
  ]
}