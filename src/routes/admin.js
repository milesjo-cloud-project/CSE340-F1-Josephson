import { Router } from 'express';
import { showUsers, handleRoleChange, handleDeleteUser, showDashboard } from '../controller/adminController.js';
import { requireRole } from '../middleware/auth.js';
import { roleRules } from '../middleware/validator.js';

const router = Router();

router.use(requireRole('admin'));

router.get('/users', showUsers);
router.get('/', showDashboard);
router.post('/users/:id/role', roleRules, handleRoleChange);
router.post('/users/:id/delete', handleDeleteUser);

export default router;