import { Router } from 'express';
import { showMyQuestions } from '../controller/questionController.js';
import { requireLogin } from '../middleware/auth.js';

const router = Router();

router.use(requireLogin);

router.get('/questions', showMyQuestions);

export default router;