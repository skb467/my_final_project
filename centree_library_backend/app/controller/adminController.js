const { comparePassword } = require('../helper/hashedPassword')
const { OK } = require('../helper/StatusCode')
const BookModel = require('../model/book')
const UserModel = require('../model/user')
const jwt = require('jsonwebtoken')
const cloudinary = require('../helper/cloudinary')
const fs = require('fs');
const FeedbackModel = require('../model/feedback')
const DownloadModel = require('../model/download')

class AdminController {
    async home(req, res) {
        try {
            res.render('index', {
                title: "Admin Login"
            })
        } catch (error) {
            console.log(error)
        }
    }

    async Login(req, res) {
        try {
            const { userid, pwd } = req.body
            if (!userid || !pwd) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const existingUser = await UserModel.findOne({ userid, isAdmin: true });
            // console.log('existingUser', existingUser);
            if (!existingUser) {
                return res.status(OK).json({ message: "UserId doesn`t exist" })
            }
            if (!existingUser.isVerified) {
                return res.status(OK).json({ message: "Please verify your email to login" })
            }
            const isMatch = await comparePassword(pwd, existingUser.pwd)
            if (!isMatch) {
                return res.status(OK).json({ message: "Invalid credentials" })
            }
            const token = jwt.sign({
                _id: existingUser._id,
                name: existingUser.fname + " " + existingUser.lname,
                email: existingUser.mail,
            }, process.env.JWT_SECRET, { expiresIn: '30m' })

            res.cookie('token', token, { expiresIn: '30m' })
            res.redirect('/admin/dashboard')
        } catch (error) {
            console.log(error)
        }
    }

    async dashboard(req, res) {
        const user = await UserModel.find({ isAdmin: false })
        const book = await BookModel.find()
        const feedback = await FeedbackModel.find()
        // console.log(req.user)
        try {
            res.render('dashboard', {
                title: "Dashboard",
                user,
                book,
                feedback,
                myuser: req.user
            })
        } catch (error) {

        }
    }

    async addBook(req, res) {
        try {
            res.render('addbook', {
                title: "Add Book",
                myuser: req.user
            })
        } catch (error) {
            console.log(error)
        }
    }

    async addingBook(req, res) {
        try {
            const { name, author, price, genre, publisher, description } = req.body
            if (!name || !author || !price || !genre || !publisher || !description) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const bookData = new BookModel({
                name, author, price, genre, publisher, description
            })
            if (req.file) {
                const result = await cloudinary.uploader.upload(req.file.path, { folder: "book" });
                bookData.image = {
                    url: result.secure_url,
                    public_id: result.public_id
                };
                fs.unlinkSync(req.file.path)
            }
            const book = await bookData.save()
            res.redirect('/admin/books')
        } catch (error) {
            console.log(error)
        }
    }

    async editBook(req, res) {
        try {
            const id = req.params.id
            const book = await BookModel.findOne({ _id: id })
            // console.log(book)
            res.render('editbook', {
                title: "Edit Book",
                book,
                myuser: req.user
            })
        } catch (error) {
            console.log(error)
        }
    }

    async editingBook(req, res) {
        try {
            const { updateid } = req.body
            const mybook = await BookModel.findOne({ _id: updateid })
            const { name, author, price, genre, publisher, description } = req.body
            if (!name || !author || !price || !genre || !publisher || !description) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const bookData = {
                name, author, price, genre, publisher, description
            }
            if (req.file) {
                if (mybook?.image?.length) {
                    for (const img of mybook.image) {
                        // Delete from Cloudinary
                        if (img.public_id) {
                            await cloudinary.uploader.destroy(img.public_id);
                        }
                    }
                    const result = await cloudinary.uploader.upload(req.file.path, { folder: "book" });

                    bookData.image = {
                        url: result.secure_url,
                        public_id: result.public_id,
                    };
                    fs.unlinkSync(req.file.path)
                }
            }
            else {
                bookData.image = mybook.image
                // console.log("no image changed")
            }
            const book = await BookModel.findByIdAndUpdate(updateid, bookData)
            res.redirect('/admin/books')
        } catch (error) {
            console.log(error)
        }
    }

    async bookList(req, res) {
        try {
            const book = await BookModel.find()
            res.render('booklist', {
                title: "Book List",
                book,
                myuser: req.user
            })
        } catch (error) {
            console.log(error)
        }
    }


    async changeBookStatus(req, res) {
        try {
            const id = req.params.id
            // console.log(id)
            const book = await BookModel.findOne({ _id: id })
            // console.log(book)
            if (book.isActive) {
                await BookModel.findByIdAndUpdate(id, { isActive: false })
            }
            else {
                await BookModel.findByIdAndUpdate(id, { isActive: true })
            }
            res.redirect('/admin/books')
        } catch (error) {
            console.log(error)
        }
    }

    async deleteBook(req, res) {
        try {
            const id = req.params.id
            const mybook = await BookModel.findOne({ _id: id })
            // console.log(mybook)
            for (const img of mybook.image) {
                // Delete from Cloudinary
                if (img.public_id) {
                    await cloudinary.uploader.destroy(img.public_id);
                }
            }
            const book = await BookModel.findByIdAndDelete({ _id: id })
            res.redirect('/admin/books')
        } catch (error) {
            console.log(error)
        }
    }

    async userList(req, res) {
        try {
            const user = await UserModel.find({ isAdmin: false })
            res.render('userlist', {
                title: "User List",
                user,
                myuser: req.user
            })
        } catch (error) {
            console.log(error)
        }
    }

    async changeUserStatus(req, res) {
        try {
            const id = req.params.id
            // console.log(id)
            const user = await UserModel.findOne({ _id: id })
            if (user.isActive) {
                await UserModel.findByIdAndUpdate(id, { isActive: false })
            }
            else {
                await UserModel.findByIdAndUpdate(id, { isActive: true })
            }
            res.redirect('/admin/users')
        } catch (error) {
            console.log(error)
        }
    }

    async deleteUser(req, res) {
        try {
            const id = req.params.id
            const user = await UserModel.findByIdAndDelete({ _id: id })
            if (user?.profimg?.length) {
                for (const img of user.profimg) {
                    // Delete from Cloudinary
                    if (img.publicId) {
                        await cloudinary.uploader.destroy(img.publicId);
                    }
                }
            }
            res.redirect('/admin/users')
        } catch (error) {
            console.log(error)
        }
    }

    async feedbackList(req, res) {
        try {
            const feedback = await FeedbackModel.find()
            res.render('feedbacklist', {
                title: "Feedback List",
                feedback,
                myuser: req.user
            })
        } catch (error) {
            console.log(error)
        }
    }

    async deleteFeedback(req, res) {
        try {
            const id = req.params.id
            const feedback = await FeedbackModel.findByIdAndDelete({ _id: id })
            res.redirect('/admin/feedbacks')
        } catch (error) {
            console.log(error)
        }
    }

    async myProfile(req, res) {
        try {
            const me = await UserModel.findOne({ mail: req.user.email })
            // console.log(me)
            res.render('profile', {
                title: "Profile",
                myuser: req.user, 
                me
            })
        } catch (error) {
            console.log(error)
        }
    }

    async editProfile(req, res) {
        try {
            const id = req.params.id
            const user = await UserModel.findOne({ _id: id })
            // console.log(book)
            res.render('editprofile', {
                title: "Edit Profile",
                user,
                myuser: req.user
            })
        } catch (error) {
            console.log(error)
        }
    }

     async editingProfile(req, res) {
        try {
            const { updateid } = req.body
            const myuser = await UserModel.findOne({ _id: updateid })
            // console.log(myuser)
            const { fname, lname, mail, userid } = req.body
            // console.log(fname)
            if (!fname || !lname || !mail || !userid) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const userData = {
                fname, lname, mail, userid, pwd: myuser.pwd
            }
            if (req.file) {
                if (myuser?.profimg?.length) {
                    for (const img of myuser.profimg) {
                        // Delete from Cloudinary
                        if (img.publicId) {
                            await cloudinary.uploader.destroy(img.publicId);
                        }
                    }
                    const result = await cloudinary.uploader.upload(req.file.path, { folder: "user" });

                    userData.profimg = {
                        url: result.secure_url,
                        publicId: result.public_id,
                    };
                    fs.unlinkSync(req.file.path)
                }
            }
            else {
                userData.profimg = myuser.profimg
                // console.log("no image changed")
            }
            const book = await UserModel.findByIdAndUpdate(updateid, userData)
            res.redirect('/admin/profile')
        } catch (error) {
            console.log(error)
        }
    }

    async logout(req, res) {
        try {
            res.clearCookie('token')
            res.redirect('/')
        } catch (error) {
            console.log(error)
        }
    }
}

module.exports = new AdminController();