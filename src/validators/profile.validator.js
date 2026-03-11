// ──────────────────────────────────────────────────
//  Profile Validators — Joi schemas
// ──────────────────────────────────────────────────
const Joi = require('joi');

const updateProfileSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).messages({
    'string.min': 'Name must be at least 3 characters long',
    'string.max': 'Name must not exceed 50 characters',
  }),

  bio: Joi.string().trim().max(500).allow('', null).messages({
    'string.max': 'Bio must not exceed 500 characters',
  }),

  phone: Joi.string()
    .trim()
    .pattern(/^[+]?[\d\s()-]{7,20}$/)
    .allow('', null)
    .messages({
      'string.pattern.base': 'Please provide a valid phone number',
    }),

  address: Joi.string().trim().max(255).allow('', null).messages({
    'string.max': 'Address must not exceed 255 characters',
  }),

  avatar_url: Joi.string().trim().uri().allow('', null).messages({
    'string.uri': 'Avatar URL must be a valid URL',
  }),
}).min(1).messages({
  'object.min': 'At least one field must be provided to update',
});

module.exports = { updateProfileSchema };
