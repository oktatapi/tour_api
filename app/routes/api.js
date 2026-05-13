import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import GuideController from '../controllers/guideController.js';
import TourController from '../controllers/tourController.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

router.get('/guides', GuideController.index);
router.get('/guides/:id', GuideController.show);
router.post('/guides', GuideController.store);
router.put('/guides/:id', GuideController.update);
router.delete('/guides/:id', GuideController.destroy);

router.get('/tours', TourController.index);
router.get('/tours/:id', TourController.show);
router.post('/tours', TourController.store);
router.put('/tours/:id', TourController.update);
router.delete('/tours/:id', TourController.destroy);

export default router
