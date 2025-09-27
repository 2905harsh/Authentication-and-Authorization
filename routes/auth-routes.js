const express = require('express');
const router = express.Router();
const {registerUser,loginUser} = require('../controllers/auth-controller');

// all routes are related to authentication and authorization

// 1 . Registration Route
router.post('/register',registerUser);

// 2. Login Route
router.post('/login',loginUser);





module.exports = router;