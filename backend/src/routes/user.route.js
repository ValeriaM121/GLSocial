import { Router } from "express"
//need to import controllers, verify google tokens, and rate limiters
import { registerUser } from "../controllers/user.controller.js" 
const router = Router();

/*
example 
router.post('/register', RegisterLimit, registerUser);
*/
router.post('/register', registerUser);

export default router;