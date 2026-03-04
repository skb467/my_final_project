const express = require('express');
const adminController = require('../controller/adminController');
const AuthCheck = require('../middleware/authCheck');
const AdminAuth = require('../middleware/adminAuth');
const imageUploads = require('../helper/imageUpload');

const route = express.Router();

route.get('/', adminController.home)
route.post('/login', adminController.Login)
route.get('/logout', adminController.logout)
route.use(AuthCheck, AdminAuth);
route.get('/dashboard', adminController.dashboard)
route.get('/addbook', adminController.addBook)
route.post('/addingbook', imageUploads.single('image'), adminController.addingBook)
route.get('/editbook/:id', adminController.editBook)
route.post('/editingbook', imageUploads.single('image'), adminController.editingBook)
route.get('/books', adminController.bookList)
route.get('/changebookstatus/:id', adminController.changeBookStatus)
route.get('/deletebook/:id', adminController.deleteBook)
route.get('/users', adminController.userList)
route.get('/changeuserstatus/:id', adminController.changeUserStatus)
route.get('/deleteuser/:id', adminController.deleteUser)
route.get('/feedbacks', adminController.feedbackList)
route.get('/deletefeedback/:id', adminController.deleteFeedback)
route.get('/editprofile/:id', adminController.editProfile)
route.post('/editingprofile', imageUploads.single('image'), adminController.editingProfile)
route.get('/profile', adminController.myProfile)

module.exports = route;


