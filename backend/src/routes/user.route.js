import { Router } from "express"
//need to import controllers, verify google tokens, and rate limiters
import { registerUser, loginUser, refreshToken, logout } from "../controllers/user.controller.js" 
const router = Router();

/*
example 
router.post('/register', RegisterLimit, registerUser);
*/
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refreshToken', refreshToken);
router.post('/logout',logout);

export default router;