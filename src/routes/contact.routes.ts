import { Router } from 'express';
import { ContactController } from '../controllers/contact.controller';

const contactRoutes = Router();
const contactController = new ContactController();

contactRoutes.post('/', contactController.create);
contactRoutes.get('/', contactController.findAll);
contactRoutes.get('/:id', contactController.findById);
contactRoutes.put('/:id', contactController.update);
contactRoutes.delete('/:id', contactController.delete);

export { contactRoutes };
