import { Op, ValidationError, UniqueConstraintError } from 'sequelize';
import { ApiError } from '../errors/api-error';
import { Contact } from '../models/contact.model';

export interface ContactPayload {
  name?: string;
  email?: string | null;
  phone?: string;
  category?: string | null;
  notes?: string | null;
}

export interface ContactFilters {
  name?: string;
  category?: string;
}

function normalizePayload(payload: ContactPayload): ContactPayload {
  return {
    name: payload.name?.trim(),
    email: payload.email?.trim() || null,
    phone: payload.phone?.trim(),
    category: payload.category?.trim() || null,
    notes: payload.notes?.trim() || null,
  };
}

function validatePayload(payload: ContactPayload, partial = false): void {
  if (!partial || payload.name !== undefined) {
    if (!payload.name?.trim()) {
      throw new ApiError(400, 'O campo name e obrigatorio.');
    }
  }

  if (!partial || payload.phone !== undefined) {
    if (!payload.phone?.trim()) {
      throw new ApiError(400, 'O campo phone e obrigatorio.');
    }
  }

  if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    throw new ApiError(400, 'O campo email deve ter um formato valido.');
  }
}

function handleSequelizeError(error: unknown): never {
  if (error instanceof UniqueConstraintError) {
    throw new ApiError(400, 'Ja existe um contato cadastrado com este email.');
  }

  if (error instanceof ValidationError) {
    throw new ApiError(400, error.errors[0]?.message || 'Dados invalidos.');
  }

  throw error;
}

export class ContactService {
  async create(payload: ContactPayload): Promise<Contact> {
    const normalizedPayload = normalizePayload(payload);
    validatePayload(normalizedPayload);

    try {
      return await Contact.create({
        name: normalizedPayload.name as string,
        email: normalizedPayload.email ?? null,
        phone: normalizedPayload.phone as string,
        category: normalizedPayload.category ?? null,
        notes: normalizedPayload.notes ?? null,
      });
    } catch (error) {
      handleSequelizeError(error);
    }
  }

  async findAll(filters: ContactFilters): Promise<Contact[]> {
    return Contact.findAll({
      where: {
        ...(filters.name
          ? { name: { [Op.like]: `%${filters.name.trim()}%` } }
          : {}),
        ...(filters.category
          ? { category: { [Op.like]: `%${filters.category.trim()}%` } }
          : {}),
      },
      order: [['name', 'ASC']],
    });
  }

  async findById(id: number): Promise<Contact> {
    const contact = await Contact.findByPk(id);

    if (!contact) {
      throw new ApiError(404, 'Contato nao encontrado.');
    }

    return contact;
  }

  async update(id: number, payload: ContactPayload): Promise<Contact> {
    const contact = await this.findById(id);
    const normalizedPayload = normalizePayload(payload);
    validatePayload(normalizedPayload, true);

    try {
      await contact.update(normalizedPayload);
      return contact;
    } catch (error) {
      handleSequelizeError(error);
    }
  }

  async delete(id: number): Promise<void> {
    const contact = await this.findById(id);
    await contact.destroy();
  }
}
