import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../errors/api-error';
import { ContactService } from '../services/contact.service';

const contactService = new ContactService();

function parseId(id: string): number {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new ApiError(400, 'ID invalido.');
  }

  return parsedId;
}

export class ContactController {
  async create(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const contact = await contactService.create(request.body);
      response.status(201).json(contact);
    } catch (error) {
      next(error);
    }
  }

  async findAll(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const contacts = await contactService.findAll({
        name: request.query.name?.toString(),
        category: request.query.category?.toString(),
      });

      response.json(contacts);
    } catch (error) {
      next(error);
    }
  }

  async findById(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const contact = await contactService.findById(parseId(request.params.id));
      response.json(contact);
    } catch (error) {
      next(error);
    }
  }

  async update(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const contact = await contactService.update(parseId(request.params.id), request.body);
      response.json(contact);
    } catch (error) {
      next(error);
    }
  }

  async delete(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      await contactService.delete(parseId(request.params.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
