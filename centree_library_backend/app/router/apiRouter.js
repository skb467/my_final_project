const express = require('express');
const appController = require('../controller/apiController');
const AuthCheck = require('../middleware/authCheck');
const AdminAuth = require('../middleware/adminAuth')

const route = express.Router();

route.post('/users', appController.addUser)
route.post('/verify-email', appController.VerifyEmail)
route.post('/login', appController.Login)
route.get('/users', appController.userList)
route.put('/users', appController.editUser)
route.post('/feedback', appController.addFeedback)
route.get('/books', appController.bookList)
route.get('/download', appController.downloadList)
route.post('/download', appController.addDownload)
route.delete('/download/:id', appController.deleteDownload)
route.put('/subscribe', appController.addSubscription)

module.exports = route;


