import { Router } from 'express';
import { showEditComment, handleUpdateComment, handleDeleteComment, showAllComments } from '../controller/commentController.js';
import { requireLogin, requireRole } from '../middleware/auth.js';
import { commentRules } from '../middleware/validator.js';


const router = Router();

// Ownership and moderation checks happen in the controller.
router.get('/:id/edit', requireLogin, showEditComment);
router.post('/:id/edit', requireLogin, commentRules, handleUpdateComment);
router.post('/:id/delete', requireLogin, handleDeleteComment);
router.get('/', requireRole('admin', 'editor'), showAllComments);

export default router;