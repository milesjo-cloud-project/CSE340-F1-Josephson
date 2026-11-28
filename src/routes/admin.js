import { Router } from 'express';
import { showUsers, handleRoleChange, handleDeleteUser, showDashboard } from '../controller/adminController.js';
import { requireRole } from '../middleware/auth.js';
import { driverRules, roleRules } from '../middleware/validator.js';
import { showAdminDrivers, showNewDriver, handleCreateDriver } from '../controller/adminDriverController.js';

const router = Router();

router.use(requireRole('admin'));

router.get('/users', showUsers);
router.get('/', showDashboard);
router.post('/users/:id/role', roleRules, handleRoleChange);
router.post('/users/:id/delete', handleDeleteUser);
router.get('/drivers', showAdminDrivers);
router.get('/drivers/new', showNewDriver);
router.post('/drivers/new', driverRules, handleCreateDriver);

export default router;