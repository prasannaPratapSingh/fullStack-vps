import express from 'express';
import { createUser, getAllUsers } from '../controllers/user.controller.js';

const router=express.Router();

// Get all users

router.get('/',getAllUsers);

// Create a new user
router.post('/',createUser);    

export default router;