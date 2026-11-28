import { Router } from 'express';
import { showUsers, handleRoleChange, handleDeleteUser, showDashboard } from '../controller/adminController.js';
import {
    showAdminDrivers, showNewDriver, handleCreateDriver,
    showEditDriver, handleUpdateDriver, handleDeleteDriver,
} from '../controller/adminDriverController.js';
import { requireRole } from '../middleware/auth.js';
import { driverRules, roleRules } from '../middleware/validator.js';

const router = Router();

router.use(requireRole('admin'));

router.get('/', showDashboard);

router.get('/users', showUsers);
router.post('/users/:id/role', roleRules, handleRoleChange);
router.post('/users/:id/delete', handleDeleteUser);

router.get('/drivers', showAdminDrivers);
router.get('/drivers/new', showNewDriver);
router.post('/drivers/new', driverRules, handleCreateDriver);
router.get('/drivers/:id/edit', showEditDriver);
router.post('/drivers/:id/edit', driverRules, handleUpdateDriver);
router.post('/drivers/:id/delete', handleDeleteDriver);

export default router;