import { Router } from 'express';
import { showNewQuestion, handleCreateQuestion, showQuestion, showQueue, handleStatusChange } from '../controller/questionController.js';
import { requireLogin, requireRole } from '../middleware/auth.js';
import { questionRules, statusRules } from '../middleware/validator.js';

const router = Router();
const staffOnly = requireRole('editor', 'admin');

router.get('/', staffOnly, showQueue);
router.get('/new', requireLogin, showNewQuestion);
router.post('/', requireLogin, questionRules, handleCreateQuestion);
router.get('/:id', requireLogin, showQuestion);
router.post('/:id/status', staffOnly, statusRules, handleStatusChange);

export default router;