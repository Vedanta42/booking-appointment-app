const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/add-user', userController.addUser);
router.get('/', userController.getUsers);
router.delete('/delete-user/:id', userController.deleteUser);

module.exports = router;