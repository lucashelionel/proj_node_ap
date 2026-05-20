import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument, swaggerOptions } from './config/swagger';
import { ApiError } from './errors/api-error';
import { contactRoutes } from './routes/contact.routes';

export const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_request: Request, response: Response) => {
  response.json({
    message: 'Agenda de Contatos API',
    docs: '/api-docs',
  });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions));
app.use('/api/contacts', contactRoutes);

app.use((_request: Request, response: Response) => {
  response.status(404).json({
    message: 'Rota nao encontrada.',
  });
});

app.use((error: Error, _request: Request, response: Response, _next: NextFunction) => {
  if (error instanceof ApiError) {
    return response.status(error.statusCode).json({
      message: error.message,
    });
  }

  console.error(error);

  return response.status(500).json({
    message: 'Erro interno do servidor.',
  });
});
