import Joi from 'joi';
import { CreateAppointmentDto } from '../dtos/createAppointmentDto';

export const appointmentSchema = Joi.object({
  insuredId: Joi.string()
    .pattern(/^\d{5}$/)
    .required()
    .messages({
      'string.pattern.base': 'insuredId must be a 5-digit string',
      'any.required': 'insuredId is required'
    }),
  
  scheduleId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': 'scheduleId must be a number',
      'number.integer': 'scheduleId must be an integer',
      'number.positive': 'scheduleId must be positive',
      'any.required': 'scheduleId is required'
    }),
  
  countryISO: Joi.string()
    .valid('PE', 'CL')
    .required()
    .messages({
      'any.only': 'countryISO must be either PE or CL',
      'any.required': 'countryISO is required'
    })
});

export const validateAppointment = (data: CreateAppointmentDto) => {
  return appointmentSchema.validate(data, { abortEarly: false });
};