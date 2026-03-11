// ──────────────────────────────────────────────────
//  Swagger / OpenAPI Configuration
// ──────────────────────────────────────────────────
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'WDC Task 2 — Backend API',
      version: '1.0.0',
      description:
        'A production-grade REST API featuring JWT authentication, MySQL integration, ' +
        'user profile CRUD, rate limiting, and HttpOnly cookie security.',
      contact: {
        name: 'Gungun Wadhwani',
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token',
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'token',
          description: 'HttpOnly cookie set on login/signup',
        },
      },
    },
    security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  },
  apis: ['./src/routes/*.js'], // JSDoc annotations in route files
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
