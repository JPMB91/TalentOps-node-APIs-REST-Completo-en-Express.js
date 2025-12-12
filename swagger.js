const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API REST Versionada con JWT',
    description: 'API con autenticación, rate limiting y logging',
    version: '2.0.0',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
      description: 'Token JWT en formato: Bearer {token}',
    },
  },
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./api-rest-completa-versionada.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);