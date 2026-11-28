import { Router } from 'express';
import { showEditorDashboard } from '../controller/editorController.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireRole('editor', 'admin'));

router.get('/', showEditorDashboard);

export default router;