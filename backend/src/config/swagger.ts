import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Portfolio CMS API',
      version: '1.0.0',
      description: 'REST API for the Developer Portfolio CMS - manages projects, technologies, experience, and admin authentication.',
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'accessToken',
          description: 'HTTP-only access token cookie',
        },
      },
    },
    security: [{ cookieAuth: [] }],
  },
  apis: ['./src/modules/**/routes.ts', './src/modules/**/controller.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
