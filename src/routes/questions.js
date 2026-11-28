import { Router } from 'express';
import { showNewQuestion, handleCreateQuestion, showQuestion } from '../controller/questionController.js';
import { requireLogin } from '../middleware/auth.js';
import { questionRules } from '../middleware/validator.js';

const router = Router();

router.get('/new', requireLogin, showNewQuestion);
router.post('/', requireLogin, questionRules, handleCreateQuestion);
router.get('/:id', requireLogin, showQuestion);

export default router;